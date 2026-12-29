(() => {
    const silkImage = "./images/silk.png"; // Optional: "./images/silk.webp"

    if (document.getElementById("store-intro") ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const intro = document.createElement("div");
    intro.id = "store-intro";

    intro.innerHTML = `
        <style>
            #store-intro {
                position: fixed;
                inset: 0;
                z-index: 99999;
                display: grid;
                place-items: center;
                overflow: hidden;
                cursor: pointer;
                font-family: Georgia, serif;
                --silk: linear-gradient(132deg,
                    #030303 5%, #3c352c 13%, #090909 18%,
                    #262525 26%, #050505 36%, #000 65%,
                    #242323 82%, #070707 90%, #302a23 98%);
            }

            #store-intro .curtain {
                position: absolute;
                inset: 0;
                background: var(--silk) center / 100% 100% no-repeat;
            }

            #store-intro .left {
                clip-path: inset(0 50% 0 0);
                animation: csLeft 1s ease-in-out 4s forwards;
            }

            #store-intro .right {
                clip-path: inset(0 0 0 50%);
                animation: csRight 1s ease-in-out 4s forwards;
            }

            #store-intro .brand {
                position: relative;
                text-align: center;
                animation: csFade .45s ease 3.75s forwards;
            }

            #store-intro .logo {
                display: grid;
                place-items: center;
                width: clamp(94px, 17vmin, 150px);
                aspect-ratio: 1;
                margin: 0 auto 24px;
                border: 1px solid #c89d5b;
                border-top-color: transparent;
                border-radius: 50%;
                color: #f4d697;
                font-size: clamp(48px, 9vmin, 78px);
                animation: csRise 1s ease-out both;
            }

            #store-intro .logo span {
                display: inline-block;
                margin-left: -.16em;
                transform: translateY(.14em);
                color: #c4914e;
            }

            #store-intro .name {
                font-size: clamp(32px, 8vw, 94px);
                letter-spacing: -.035em;
                line-height: 1.2;
                background: linear-gradient(110deg,
                    #be8d4d, #ffe6ad, #fff, #d3a35e, #ffdfaa);
                background-size: 240% 100%;
                background-clip: text;
                -webkit-background-clip: text;
                color: transparent;
                animation: csRise .9s ease-out .6s both,
                           csShine 2.6s ease-in-out 1.2s both;
            }

            #store-intro .line {
                width: min(58vw, 360px);
                height: 2px;
                margin: 32px auto 0;
                background: #493820;
            }

            #store-intro .gold {
                position: relative;
                height: 100%;
                background: linear-gradient(90deg, #996532, #ffe7ad);
                animation: csLoad 4s linear forwards;
            }

            #store-intro .gold::after {
                content: "";
                position: absolute;
                right: -3px;
                top: -3px;
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background: #fff6dc;
                box-shadow: 0 0 14px 4px #e7b75a;
            }

            @keyframes csRise {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }

            @keyframes csShine {
                from { background-position: 100% center; }
                to { background-position: 0% center; }
            }

            @keyframes csLoad {
                from { width: 0; }
                to { width: 100%; }
            }

            @keyframes csFade {
                to { opacity: 0; }
            }

            @keyframes csLeft {
                to { transform: translateX(-50%); }
            }

            @keyframes csRight {
                to { transform: translateX(50%); }
            }
        </style>

        <div class="curtain left"></div>
        <div class="curtain right"></div>

        <div class="brand">
            <div class="logo"><div>C<span>S</span></div></div>
            <div class="name">Clothing Store</div>
            <div class="line"><div class="gold"></div></div>
        </div>
    `;

    if (silkImage) {
        const image = new Image();
        image.onload = () => {
            intro.style.setProperty("--silk", 'url("' + image.src + '")');
        };
        image.src = silkImage;
    }

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.appendChild(intro);

    const timer = setTimeout(finish, 5000);

    function finish() {
        clearTimeout(timer);
        intro.remove();
        document.documentElement.style.overflow = previousOverflow;
        document.removeEventListener("keydown", skip);
    }

    function skip(event) {
        if (event.key === "Escape") finish();
    }

    intro.addEventListener("click", finish);
    document.addEventListener("keydown", skip);
})();