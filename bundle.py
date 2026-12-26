"""Build a self-contained portfolio from the checked-in demo snapshots."""
import argparse
import json
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parent


def build(refresh=False):
    apps = json.loads((ROOT / 'catalog.json').read_text(encoding='utf8'))
    slugs = [app['slug'] for app in apps]
    if len(slugs) != 11 or len(set(slugs)) != len(slugs):
        raise ValueError('Expected eleven unique projects')
    snapshots = ROOT / 'demos'
    snapshots.mkdir(exist_ok=True)
    files = []
    # The final three engineering views share one interactive shell.
    for slug in slugs[:8] + ['engineering']:
        dest = snapshots / (slug + '.html')
        if refresh:
            source = ROOT.parent / ('Analytics Lab.html' if slug == 'engineering'
                                    else slug + '/index.html')
            shutil.copyfile(source, dest)
        files.append(dest.read_text(encoding='utf8'))
    cards = [[a[k] for k in ('name', 'category', 'color', 'description')] for a in apps]
    page = (ROOT / 'home.in').read_text(encoding='utf8')
    for key, data in [('APPLIST', cards), ('SLUGS', slugs), ('FILES', files)]:
        if page.count(key) != 1:
            raise ValueError(f'Invalid template marker {key}')
        page = page.replace(key, json.dumps(data).replace('<', r'\u003c'))
    (ROOT / 'index.html').write_text(page, encoding='utf8')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--refresh', action='store_true', help='Copy updated sibling projects')
    build(parser.parse_args().refresh)
