document.addEventListener('DOMContentLoaded', () => {
    const injectComponent = (placeholderId, path) =>
        fetch(path)
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Failed to load ${path}`);
                }
                return response.text();
            })
            .then((html) => {
                const placeholder = document.getElementById(placeholderId);
                if (placeholder) {
                    placeholder.outerHTML = html;
                }
            })
            .catch(() => {});

    Promise.all([
        injectComponent('nav-placeholder', 'components/nav.html'),
        injectComponent('footer-placeholder', 'components/footer.html')
    ]).then(() => {
        document.dispatchEvent(new CustomEvent('common-elements-loaded'));
    });
});
