"""Refresh the Chinese web font and optionally the Latin text font.
Requires fonttools[woff] (FontTools + Brotli) and the original OFL sources.
"""
from pathlib import Path
import argparse
from fontTools.ttLib import TTCollection, TTFont
from fontTools.subset import Options, Subsetter
from fontTools.varLib.instancer import instantiateVariableFont

parser = argparse.ArgumentParser()
parser.add_argument('--chinese-source', required=True, help='NotoSerifSC[wght].ttf, full JP variable font, or legacy TTC source')
parser.add_argument('--latin-source', help='MartelSans-Regular.ttf')
parser.add_argument('--extra-text', type=Path, help='Optional local text to include in the glyph coverage (for example, profile placeholders after substitution)')
args = parser.parse_args()
root = Path(__file__).resolve().parents[1] / 'site'
copy = ''.join(p.read_text() for p in root.iterdir() if p.suffix in ('.html', '.js', '.css'))
if args.extra_text:
    copy += args.extra_text.read_text(encoding='utf-8')
copy += ''.join(chr(i) for i in range(32, 127))
options = Options()
options.flavor = 'woff2'
options.name_IDs = ['*']
options.name_legacy = True
options.name_languages = ['*']
options.layout_features = ['*']
if Path(args.chinese_source).suffix.lower() == '.ttc':
    collection = TTCollection(args.chinese_source)
    font = next(f for f in collection.fonts if f['name'].getDebugName(6) == 'DreamHanSerifHC-W15')
    # The legacy collection contains an invalid, unused BASE variation store.
    if 'BASE' in font:
        del font['BASE']
    filename = 'dream-han-serif-hc-w15.woff2'
else:
    font = TTFont(args.chinese_source)
    family = font['name'].getBestFamilyName()
    if family not in ('Noto Serif CJK JP', 'Noto Serif SC') or 'fvar' not in font:
        parser.error('Expected a Noto Serif SC or full Noto Serif CJK JP variable font')
    filename = 'noto-serif-jp.woff2' if family == 'Noto Serif CJK JP' else 'noto-serif-sc.woff2'
    han = {ord(c) for c in copy if '\u3400' <= c <= '\u9fff'}
    missing = han.difference(font.getBestCmap())
    if missing:
        parser.error('Missing Han characters: ' + ''.join(map(chr, sorted(missing))))
    if family == 'Noto Serif CJK JP':
        # Keep the JP outlines when the surrounding HTML language is zh-CN.
        options.layout_features = sorted({
            feature.FeatureTag for table in ('GSUB', 'GPOS') if table in font
            for feature in font[table].table.FeatureList.FeatureRecord
            if feature.FeatureTag != 'locl'
        })
subset = Subsetter(options=options)
subset.populate(text=copy)
subset.subset(font)
if 'fvar' in font:
    weight = 500 if filename == 'dream-han-serif-hc-w15.woff2' else (500, 600)
    font = instantiateVariableFont(font, {'wght': weight}, inplace=True,
                                   updateFontNames=filename == 'noto-serif-sc.woff2')
font.flavor = 'woff2'
font.save(root / 'assets' / filename)
print(f'Refreshed {filename}.')
if args.latin_source:
    font = TTFont(args.latin_source)
    if font['name'].getDebugName(6) != 'MartelSans-Regular':
        parser.error('--latin-source must be Martel Sans Regular')
    subset = Subsetter(options=options)
    subset.populate(unicodes=list(range(32, 592)) + list(range(8192, 8304)) + list(range(8592, 8704)))
    subset.subset(font)
    font.flavor = 'woff2'
    font.save(root / 'assets/martel-sans.woff2')
    print('Refreshed Martel Sans Regular.')
