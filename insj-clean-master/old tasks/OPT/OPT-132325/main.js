Insider.eventManager.once('click.ins:switcht:' + 132, window, function (e) {
    console.log(e.target)
    console.log('tıkladnı')
});


const names = [];
Object.keys(Insider.eventManager.namespaces).forEach((key) => {
    names.push({name: key, selector: Insider.eventManager.namespaces[key].selector})
})

names.forEach((event, index) => {
    if(index <= 10) {
        Insider.eventManager.off(event.name, event.selector)
    }
})


Insider.eventManager.off('touchend.cash:payment:c2277', names[0].selector)


