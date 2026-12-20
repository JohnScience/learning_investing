(function () {
    var baseUrl = "https://cdn.jsdelivr.net/npm/katex@0.16.22/dist/";
    var stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = baseUrl + "katex.min.css";
    document.head.appendChild(stylesheet);

    function loadScript(src) {
        return new Promise(function (resolve, reject) {
            var script = document.createElement("script");
            script.src = src;
            script.onload = resolve;
            script.onerror = function () {
                reject(new Error("Failed to load KaTeX script: " + src));
            };
            document.head.appendChild(script);
        });
    }

    loadScript(baseUrl + "katex.min.js")
        .then(function () {
            return loadScript(baseUrl + "contrib/auto-render.min.js");
        })
        .then(function () {
            renderMathInElement(document.querySelector("main"), {
                delimiters: [
                    { left: "$$", right: "$$", display: true },
                    { left: "$", right: "$", display: false },
                    { left: "\\[", right: "\\]", display: true },
                    { left: "\\(", right: "\\)", display: false }
                ],
                throwOnError: false
            });
        })
        .catch(function (error) {
            console.error(error);
        });
})();
