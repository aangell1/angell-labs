const {
    chromium
} = require('playwright'), assert = require('assert');
(async () => {
    const browser = await chromium.launch({
        channel: 'chrome',
        headless: true
    });
    try {
        const p = await browser.newPage({
            viewport: {
                width: 1280,
                height: 940
            }
        });
        let errors = [];
        p.on('pageerror', e => {
            console.log(e);
            errors.push(e)
        });
        await p.goto(process.argv[2] || 'file://' + __dirname + '/index.html');
        p.setDefaultTimeout(10000);

        assert.equal(await p.locator('.featured .card').count(),4);
        await p.click('#fun');
        for (let i = 0; i < 11; i++) {
            if (i === 8) await p.click('#eng');
            await p.click('[data-i="' + i + '"]');
            const f = p.frameLocator('iframe'),
                l = s => f.locator(s),
                click = s => l(s).click(),
                txt = s => l(s).innerText();
            await l('h1').waitFor();
            console.log(i, await txt('h1'));
            if (i === 0) {
                await click('#auto');
                assert((await txt('#curve')).includes('11.12s'));
                await click('#go');
                await l('#result h2').waitFor({
                    timeout: 8000
                });
                await l('#scrub').fill('100');
                assert.equal(await txt('#clock'),'2.00 s');
                assert.equal(await l('#replay tr').count(),6);
            }
            if (i === 1) {
                await l('#a').selectOption('Cavaliers');
                await click('#run');
                await click('[data-score="33"]');
                assert((await txt('#board')).includes('100.0 point swing'));
                assert((await txt('#board')).includes('Exact'));
                assert((await txt('#board')).includes('Cavaliers'))
            }
            if (i === 2) {
                await click('#daily');
                await l('#mode').selectOption('Precision');
                await click('#play');
                for (let j = 0; j < 10; j++) await click('#dot');
                assert((await txt('#msg')).includes('1000'))
            }
            if (i === 3) {
                await l('#source').selectOption('My sessions');
                await click('#add');
                assert((await txt('#sets')).includes('185'));
                await click('#undo')
            }
            if (i === 4) {
                await l('#friend').fill(await l('#me').inputValue());
                assert((await txt('#results')).includes('100.0%'))
            }
            if (i === 5) {
                await l('#year').selectOption('2008');
                await click('#next');
                assert((await l('#windows').textContent()).includes('46 overlapping'));
                assert((await txt('#board')).includes('$6,345'))
            }
            if (i === 6) {
                await click('#spin');
                await click('#city1');
                assert((await txt('#costs')).includes('Left over'));
                assert((await txt('#list')).toLowerCase().includes('matches'))
            }
            if (i === 7) {
                await click('#inspect');
                assert.equal(await l('#heat span').count(),64);
                assert((await txt('#qualityText')).includes('1526'));
                await l('#sweep').fill('0');
                assert((await txt('#qualityText')).includes('85 mistakes'));
                await l('#model').selectOption('Logistic regression');
                assert((await txt('#qualityText')).includes('94 mistakes'));
            }
            if(i === 10) await l('#strategies').waitFor();
            if (i > 7) assert.equal(await txt('#title'), ['Policy Replay', 'Demand Backtest', 'Response Audit'][i - 8]);
            await p.setViewportSize({
                width: 375,
                height: 800
            });
            assert(await l('body').evaluate(b => b.scrollWidth <= 375));
            assert((await p.locator('#code').getAttribute('href')).startsWith('https://github.com/aangell1/'));
            await p.click('#close');
            await p.setViewportSize({
                width: 1280,
                height: 940
            })
        }
        await p.click('#school');
        assert.equal(await p.locator('.archive').count(), 9);
        await p.click('#fun');
        assert.equal(await p.locator('.card').count(), 8);
        assert(!errors.length)
    } finally {
        await browser.close()
    }
})()