/**
 * 主动向 Bing / IndexNow 生态提交本站 sitemap 里的全部 URL。
 *
 * 背景：GSC 只是 Google 的事后报表；新帖发布后等搜索引擎自己来抓是「被动收录」。
 * IndexNow 让 Bing（及共享同一端点的 Yandex、Seznam 等）在几分钟内发现新 URL。
 * 百度/搜狗/360 没有开放免鉴权的推送接口，仍需站长平台 token（见 docs 备忘）。
 *
 * 用法：
 *   node scripts/indexnow.mjs            # 提交 sitemap 全部 URL（每批 10000 条）
 *   node scripts/indexnow.mjs --dry-run  # 只拉 sitemap 统计 URL 数，不发请求
 *   node scripts/indexnow.mjs --limit 50 # 只提交前 N 条（调试用）
 *
 * 密钥：INDEXNOW_KEY 环境变量，缺省读 public/<key>.txt 的文件名（IndexNow 要求
 * 密钥文件公开可访问于 https://<host>/<key>.txt，内容与文件名一致）。
 */
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import process from 'node:process'

const SITE_URL = (process.env.SITE_URL || 'https://www.shenzjd.com').replace(/\/$/, '')
const HOST = new URL(SITE_URL).host
const args = new Set(process.argv.slice(2))
const DRY_RUN = args.has('--dry-run')
const limitArg = process.argv.find(a => a.startsWith('--limit'))
const LIMIT = limitArg ? Number(limitArg.includes('=') ? limitArg.split('=')[1] : process.argv[process.argv.indexOf(limitArg) + 1]) : 0

const BATCH_SIZE = 10000
const ENDPOINT = 'https://api.indexnow.org/indexnow'

function resolveKey() {
  if (process.env.INDEXNOW_KEY?.trim()) {
    return process.env.INDEXNOW_KEY.trim()
  }
  const keyFile = readdirSync('public').find(name => /^[0-9a-f]{32}\.txt$/.test(name))
  if (!keyFile) {
    throw new Error('找不到 public/<32位hex>.txt 密钥文件，且未设置 INDEXNOW_KEY')
  }
  const key = keyFile.replace(/\.txt$/, '')
  const content = readFileSync(join('public', keyFile), 'utf8').trim()
  if (content !== key) {
    throw new Error(`${keyFile} 的内容与文件名不一致，IndexNow 校验会失败`)
  }
  return key
}

async function fetchText(url, attempt = 1) {
  try {
    const res = await fetch(url, {
      headers: { 'user-agent': 'shenzjd-indexnow/1.0' },
      signal: AbortSignal.timeout(15000),
    })
    if (!res.ok) {
      throw new Error(`GET ${url} -> ${res.status}`)
    }
    return await res.text()
  }
  catch (err) {
    if (attempt < 3) {
      return fetchText(url, attempt + 1)
    }
    throw err
  }
}

function extractLocs(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim())
}

/** 并发受限的 map：全站有 500+ 子地图，一次性并发会被服务端/网关打挂 */
async function mapLimit(items, concurrency, fn) {
  const results = Array.from({ length: items.length })
  let cursor = 0
  async function worker() {
    while (cursor < items.length) {
      const index = cursor++
      results[index] = await fn(items[index], index)
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, worker))
  return results
}

/** 展开 sitemap index 并返回所有页面 URL（去重）；单个子地图失败只告警不中断 */
async function collectUrls() {
  const indexXml = await fetchText(`${SITE_URL}/sitemap.xml`)
  if (!/<sitemapindex[\s>]/.test(indexXml)) {
    return extractLocs(indexXml)
  }
  const children = extractLocs(indexXml)
  const failed = []
  const lists = await mapLimit(children, 4, async (loc) => {
    try {
      return extractLocs(await fetchText(loc))
    }
    catch (err) {
      failed.push(`${loc}: ${err.message}`)
      return []
    }
  })
  if (failed.length > 0) {
    console.warn(`有 ${failed.length}/${children.length} 个子地图拉取失败：`, failed.slice(0, 3))
  }
  return [...new Set(lists.flat())]
}

async function submitBatch(key, urls) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key,
      keyLocation: `${SITE_URL}/${key}.txt`,
      urlList: urls,
    }),
  })
  const body = await res.text()
  if (!res.ok) {
    throw new Error(`IndexNow 返回 ${res.status}: ${body.slice(0, 300)}`)
  }
  return res.status
}

async function main() {
  const key = resolveKey()
  const urls = await collectUrls()
  const target = LIMIT > 0 ? urls.slice(0, LIMIT) : urls
  console.info(`sitemap 共 ${urls.length} 个 URL，本次提交 ${target.length} 个 -> host=${HOST}`)
  if (DRY_RUN) {
    console.info('dry-run，示例：', target.slice(0, 5))
    return
  }
  for (let i = 0; i < target.length; i += BATCH_SIZE) {
    const batch = target.slice(i, i + BATCH_SIZE)
    const status = await submitBatch(key, batch)
    console.info(`批次 ${i / BATCH_SIZE + 1}: ${batch.length} 个 URL -> HTTP ${status}`)
  }
}

main()
  .then(() => {
    // undici 的 keep-alive 连接池会让进程多挂一会儿，显式退出
    process.exit(0)
  })
  .catch((err) => {
    console.error(err.message)
    process.exit(1)
  })
