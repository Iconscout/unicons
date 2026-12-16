// IconScout SVG compression settings for the monochrome icons (svgo 3).
// The same plugins svgo 1 ran with the old settings, listed explicitly; the
// ones that were turned off are left out. Output stays on one line, as svgo 1
// wrote it (it ignored the old top-level pretty/indent options).
module.exports = {
  floatPrecision: 3,
  plugins: [
    'removeDoctype',
    'removeXMLProcInst',
    'removeComments',
    'removeMetadata',
    'removeEditorsNSData',
    { name: 'inlineStyles', params: { onlyMatchedOnce: false } },
    'minifyStyles',
    'convertStyleToAttrs',
    'cleanupIds',
    'removeRasterImages',
    'removeUselessDefs',
    'cleanupNumericValues',
    'cleanupListOfValues',
    'convertColors',
    'removeUnknownsAndDefaults',
    'removeNonInheritableGroupAttrs',
    'removeUselessStrokeAndFill',
    'removeEmptyText',
    'collapseGroups',
    'convertTransform',
    'removeEmptyAttrs',
    'removeEmptyContainers',
    'mergePaths',
    'removeUnusedNS',
    'sortAttrs',
    'removeTitle',
    'removeDesc',
    'removeStyleElement',
    'removeScriptElement',
  ],
}
