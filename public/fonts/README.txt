QUICK ERA DEVELOPMENTS — brand font files

The following self-hosted webfont files must be supplied by the client and placed in this folder:

  butler-300.woff2
  butler-400.woff2
  butler-500.woff2
  butler-700.woff2
  dxrigraf-300.woff2
  dxrigraf-400.woff2
  dxrigraf-500.woff2
  dxrigraf-700.woff2
  neosansarabic-400.woff2
  abdojoody-700.woff2

The CSS in app/globals.css already declares @font-face rules with font-display: swap.
Until the files are present, the site gracefully falls back to Georgia / Tahoma / system fonts.

TODO: confirm webfont licences for DX Rigraf and Neo Sans Arabic before launch.
