function init() {
    const data = {
        name: 'Каталог товаров',
        hasChildren: true,
        items: [
            {
                name: 'Мойки',
                hasChildren: true,
                items: [
                    {
                        name: 'Ulgran',
                        hasChildren: true,
                        items: [
                            { name: 'Smth', hasChildren: false, items: [] },
                            { name: 'Smth', hasChildren: false, items: [] }
                        ]
                    },
                    { name: 'Vigro Mramor', hasChildren: false, items: [] },
                    {
                        name: 'Handmade',
                        hasChildren: true,
                        items: [
                            { name: 'Smth', hasChildren: false, items: [] },
                            { name: 'Smth', hasChildren: false, items: [] }
                        ]
                    },
                    { name: 'Vigro Glass', hasChildren: false, items: [] }
                ]
            },
            {
                name: 'Фильтры',
                hasChildren: true,
                items: [
                    {
                        name: 'Ulgran',
                        hasChildren: true,
                        items: [
                            { name: 'Smth', hasChildren: false, items: [] },
                            { name: 'Smth', hasChildren: false, items: [] }
                        ]
                    },
                    { name: 'Vigro Mramor', hasChildren: false, items: [] }
                ]
            }
        ]
    };

    const catalog = new ListItems(document.getElementById('list-items'), data);
    catalog.render();
    catalog.init();
}

function ListItems(el, data) {
    this.el = el;
    this.data = data;

    this.init = function () {
        this.el.addEventListener('click', event => {
            const button = event.target.closest('[data-open]');

            if (!button) {
                return;
            }

            const parent = button.closest('[data-parent]');
            this.toggleItems(parent, button);
        });
    };

    this.render = function () {
        this.el.innerHTML = this.renderParent(this.data);
    };

    this.renderParent = function (data) {
        const children = data.items.map(item => {
            if (item.hasChildren) {
                return this.renderParent(item);
            }

            return this.renderChildren(item);
        }).join('');

        return `
            <div class="list-item list-item_open" data-parent>
                <button class="list-item__inner list-item__toggle" type="button" data-open aria-expanded="true">
                    <img class="list-item__arrow" src="img/chevron-down.png" alt="">
                    <span class="list-item__folder" aria-hidden="true"></span>
                    <span>${escapeText(data.name)}</span>
                </button>
                <div class="list-item__items">${children}</div>
            </div>
        `;
    };

    this.renderChildren = function (data) {
        return `
            <div class="list-item">
                <div class="list-item__inner list-item__inner_leaf">
                    <span class="list-item__folder" aria-hidden="true"></span>
                    <span>${escapeText(data.name)}</span>
                </div>
            </div>
        `;
    };

    this.toggleItems = function (parent, button) {
        const isOpen = parent.classList.toggle('list-item_open');
        button.setAttribute('aria-expanded', String(isOpen));
    };
}

function escapeText(text) {
    return text
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;');
}

init();
