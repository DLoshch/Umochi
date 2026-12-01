class SiteHeader extends HTMLElement {
    connectedCallback(){
        const root = this.getAttribute("root") ?? "";
        this.innerHTML = `
        <header>
            <a id="logo" href="${root}index.html">
                <img src="${root}Icons/logo.svg" alt="umochi logo" width="24">
                <span>umochi</span>
            </a>
            <button id="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="menu-dropdown">
                <img src="${root}Icons/menu.svg" alt="" width="24">
            </button>
            <div id="menu-dropdown">
                <nav>
                    <ul id="nav-links">
                        <li class="has-mega nav-menu">
                            <a href="${root}Pages/menu.html">Menu</a>
                            <button class="mega-toggle" type="button" data-label="menu" aria-label="Show menu links" aria-expanded="false" aria-controls="menu-menu"></button>
                            <div class="mega-menu" id="menu-menu">
                                <div id="mega-dishes">
                                    <h3>Dishes</h3>
                                    <ul>
                                        <li><a href="${root}Pages/menu.html?category=sushi">Sushi &amp; Rolls</a></li>
                                        <li><a href="${root}Pages/menu.html?category=starters">Starters</a></li>
                                        <li><a href="${root}Pages/menu.html?category=ramen">Ramen &amp; Wok</a></li>
                                        <li><a href="${root}Pages/menu.html?category=desserts">Desserts</a></li>
                                        <li><a href="${root}Pages/menu.html?category=drinks">Drinks</a></li>
                                    </ul>
                                    <a class="mega-link" href="${root}Pages/menu.html">All dishes →</a>
                                </div>
                                <div id="mega-dietary">
                                    <h3>Dietary</h3>
                                    <ul>
                                        <li><a href="${root}Pages/menu.html?filter=vegetarian">Vegetarian</a></li>
                                        <li><a href="${root}Pages/menu.html?filter=vegan">Vegan</a></li>
                                        <li><a href="${root}Pages/menu.html?filter=gluten-free">Gluten-free</a></li>
                                        <li><a href="${root}Pages/menu.html?filter=spicy">Spicy</a></li>
                                    </ul>
                                </div>
                            </div>
                        </li>
                        <li class="has-mega nav-about">
                            <a href="${root}Pages/about.html">About</a>
                            <button class="mega-toggle" type="button" data-label="about" aria-label="Show about links" aria-expanded="false" aria-controls="about-menu"></button>
                            <div class="mega-menu" id="about-menu">
                                <div class="mega-discover">
                                    <h3>Discover</h3>
                                    <ul>
                                        <li><a href="${root}Pages/about.html">About us</a></li>
                                        <li><a href="${root}index.html#about-us">Our story</a></li>
                                        <li><a href="${root}Pages/about.html#about-contact">Get in touch</a></li>
                                        <li><a href="${root}Pages/about.html#about-visit">Find us</a></li>
                                    </ul>
                                </div>
                                <div class="mega-hours">
                                    <h3>Opening hours</h3>
                                    <p><span>Mon – Thu</span> 12:00 – 22:00</p>
                                    <p><span>Fri – Sat</span> 12:00 – 23:00</p>
                                    <p><span>Sunday</span> 13:00 – 21:00</p>
                                    <a class="mega-link" href="https://www.google.com/maps/search/?api=1&query=Denny+Street,+Tralee,+Co.+Kerry,+Ireland" target="_blank" rel="noopener">Get directions →</a>
                                </div>
                            </div>
                        </li>
                    </ul>
                </nav>
                <a id="cart" href="${root}Pages/checkout.html">
                    <span>Basket(0)</span>
                    <img src="${root}Icons/basket.svg" alt="shopping basket" width="36">
                </a>
            </div>
        </header>
        <div id="sub-header">
            <nav id="category-bar" class="sub-bar" aria-label="Menu categories">
                <ul>
                    <li><a href="${root}Pages/menu.html">All dishes</a></li>
                    <li><a href="${root}Pages/menu.html?category=sushi">Sushi &amp; Rolls</a></li>
                    <li><a href="${root}Pages/menu.html?category=starters">Starters</a></li>
                    <li><a href="${root}Pages/menu.html?category=ramen">Ramen &amp; Wok</a></li>
                    <li><a href="${root}Pages/menu.html?category=desserts">Desserts</a></li>
                    <li><a href="${root}Pages/menu.html?category=drinks">Drinks</a></li>
                    <li class="has-mega">
                        <button class="mega-toggle" type="button" data-label="dietary" aria-label="Show dietary links" aria-expanded="false" aria-controls="dietary-menu">Dietary</button>
                        <div class="mega-menu" id="dietary-menu">
                            <ul>
                                <li><a href="${root}Pages/menu.html?filter=vegetarian">Vegetarian</a></li>
                                <li><a href="${root}Pages/menu.html?filter=vegan">Vegan</a></li>
                                <li><a href="${root}Pages/menu.html?filter=gluten-free">Gluten-free</a></li>
                                <li><a href="${root}Pages/menu.html?filter=spicy">Spicy</a></li>
                            </ul>
                        </div>
                    </li>
                </ul>
            </nav>
            <nav id="about-bar" class="sub-bar" aria-label="More">
                <ul>
                    <li class="has-mega">
                        <button class="mega-toggle" type="button" data-label="more" aria-label="Show more links" aria-expanded="false" aria-controls="about-bar-menu">More</button>
                        <div class="mega-menu" id="about-bar-menu">
                            <div class="mega-discover">
                                <h3>Discover</h3>
                                <ul>
                                    <li><a href="${root}Pages/about.html">About us</a></li>
                                    <li><a href="${root}index.html#about-us">Our story</a></li>
                                    <li><a href="${root}Pages/about.html#about-contact">Get in touch</a></li>
                                    <li><a href="${root}Pages/about.html#about-visit">Find us</a></li>
                                </ul>
                            </div>
                            <div class="mega-hours">
                                <h3>Opening hours</h3>
                                <p><span>Mon – Thu</span> 12:00 – 22:00</p>
                                <p><span>Fri – Sat</span> 12:00 – 23:00</p>
                                <p><span>Sunday</span> 13:00 – 21:00</p>
                                <a class="mega-link" href="https://www.google.com/maps/search/?api=1&query=Denny+Street,+Tralee,+Co.+Kerry,+Ireland" target="_blank" rel="noopener">Get directions →</a>
                            </div>
                        </div>
                    </li>
                </ul>
            </nav>
        </div>
        `;

        const normalize = path => path.replace(/index\.html$/, "");
        this.querySelectorAll("#nav-links > li > a").forEach(link => {
            if (normalize(link.pathname) === normalize(location.pathname)) {
                link.setAttribute("aria-current", "page");
            }
        });
    }
}

customElements.define("site-header", SiteHeader);
