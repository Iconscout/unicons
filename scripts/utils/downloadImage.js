const fs = require('fs')
const axios = require('axios')

const downloadImage = async (url, path, parseSVG) => {
  // console.log(`Downloading Image: ${url}`)
  // axios image download with response type "stream"
  const response = await axios.get(url)

  // Replace extra characters such as new lines, tabs from file, and the
  // whitespace the API leaves between tags, so a download of an unchanged
  // icon is byte-identical to the committed file (no whitespace-only diffs)
  let svg = response.data
    .replace(/\r+|\n+|\t+/gm, '')
    .replace(/>\s+</g, '><')
    .trim()

  // If we've to modify svg before saving
  if (parseSVG) {
    svg = await parseSVG(svg)
  }

  fs.writeFileSync(path, svg, 'utf-8')
}

module.exports = downloadImage
