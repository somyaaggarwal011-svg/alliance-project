/* ==========================================================================
   Alliance University Portal - Client-Side Router (router.js)
   Handles: Hash URL parsing, query params, views mapping, transition effects.
   ========================================================================== */

(function() {
    class ClientRouter {
        constructor() {
            this.routes = {};
            this.appContentNode = null;
            this.currentPath = null;
            this.queryParams = {};

            // Bind listeners
            window.addEventListener('hashchange', () => this.handleRouting());
            window.addEventListener('DOMContentLoaded', () => {
                this.appContentNode = document.getElementById('app-content');
                this.handleRouting();
            });
        }

        // Register a path route with a renderer function
        addRoute(path, renderFunction) {
            this.routes[path] = renderFunction;
        }

        // Navigate programmatically
        navigate(path) {
            window.location.hash = '#' + path;
        }

        // Parse query parameters: ?school=asob -> { school: "asob" }
        parseQueryParams(hashString) {
            const params = {};
            const queryIndex = hashString.indexOf('?');
            if (queryIndex !== -1) {
                const queryString = hashString.substring(queryIndex + 1);
                const pairs = queryString.split('&');
                for (const pair of pairs) {
                    const [key, value] = pair.split('=');
                    if (key) {
                        params[decodeURIComponent(key)] = decodeURIComponent(value || '');
                    }
                }
            }
            return params;
        }

        // Main Router execution logic
        handleRouting() {
            const hash = window.location.hash || '#/';
            const pathWithQuery = hash.substring(1); // strip leading '#'
            
            // Separate path and query string
            const queryIndex = pathWithQuery.indexOf('?');
            const path = queryIndex !== -1 ? pathWithQuery.substring(0, queryIndex) : pathWithQuery;
            
            this.currentPath = path || '/';
            this.queryParams = this.parseQueryParams(pathWithQuery);

            // Clean path matching
            const matchedRenderer = this.routes[this.currentPath] || this.routes['/']; // fallback to home

            // Apply transition layout effect
            if (this.appContentNode) {
                // Scroll to top of the screen
                window.scrollTo({ top: 0, behavior: 'instant' });

                // Render transition: fade out, render, fade in
                this.appContentNode.style.opacity = '0';
                
                setTimeout(() => {
                    // Update navigation links highlight
                    this.updateNavHighlight();

                    // Close mobile nav drawer if open
                    const drawer = document.querySelector('.mobile-drawer');
                    const overlay = document.querySelector('.mobile-drawer-overlay');
                    if (drawer && drawer.classList.contains('open')) {
                        drawer.classList.remove('open');
                        overlay.classList.remove('open');
                    }

                    // Execute view renderer
                    try {
                        matchedRenderer(this.queryParams);
                    } catch (e) {
                        console.error("View rendering failed for route: " + this.currentPath, e);
                        this.appContentNode.innerHTML = `
                            <div class="container py-section text-center">
                                <h2 class="section-title">An Error Occurred</h2>
                                <p class="section-desc">Unable to load the requested page. Please try reloading.</p>
                                <a href="#/" class="btn btn-primary mt-4">Return Home</a>
                            </div>
                        `;
                    }

                    // Fade-in animation triggers
                    this.appContentNode.style.opacity = '1';
                    this.appContentNode.classList.remove('fade-enter-active');
                    void this.appContentNode.offsetWidth; // trigger reflow for css reflow
                    this.appContentNode.classList.add('fade-enter-active');
                }, 150);
            }
        }

        // Highlights the active navbar link matching current hash
        updateNavHighlight() {
            const normalPathName = this.currentPath === '/' ? 'home' : this.currentPath.replace('/', '');
            
            // Update desktop navbar links
            document.querySelectorAll('.nav-link').forEach(link => {
                const pageAttr = link.getAttribute('data-page');
                if (pageAttr === normalPathName) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });

            // Update mobile menu drawer links
            document.querySelectorAll('.mobile-nav-link').forEach(link => {
                const pageAttr = link.getAttribute('data-page');
                if (pageAttr === normalPathName) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
        }
    }

    // Attach to global window scope
    window.Router = new ClientRouter();
})();
