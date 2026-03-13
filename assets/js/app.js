pdfjsLib.GlobalWorkerOptions.workerSrc =
"https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

// const pdfUrl = "pdf/sample.pdf";
const pdfUrl = window.PDF_FLIPBOOK_FILE;

const bookElement = document.getElementById("book");

let pageFlip = null;

/* Load PDF and render pages */

async function loadPDF() {

    const pdf = await pdfjsLib.getDocument(pdfUrl).promise;

    const pages = [];

    for (let i = 1; i <= pdf.numPages; i++) {

        const page = await pdf.getPage(i);

        const viewport = page.getViewport({ scale: 1.6 });

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        await page.render({
            canvasContext: context,
            viewport: viewport
        }).promise;

        const pageDiv = document.createElement("div");
        pageDiv.classList.add("page");

        pageDiv.appendChild(canvas);

        pages.push(pageDiv);
    }

    initFlipBook(pages);
}

/* Initialize FlipBook */

function initFlipBook(pages) {

    pageFlip = new St.PageFlip(bookElement, {

        width: 500,
        height: 650,

        size: "stretch",

        minWidth: 315,
        maxWidth: 1000,

        minHeight: 420,
        maxHeight: 1350,

        maxShadowOpacity: 0.5,

        showCover: true,

        mobileScrollSupport: false,

        useMouseEvents: true,

        clickEventForward: true

    });

    pageFlip.loadFromHTML(pages);

    /* Update page number */

    pageFlip.on("flip", (e) => {

        const pageNum = document.getElementById("page-num");
        if (pageNum) {
            pageNum.textContent = e.data + 1;
        }

    });

    bindControls();
}

/* Bind navigation buttons */

function bindControls() {

    const nextBtn = document.getElementById("next");
    const prevBtn = document.getElementById("prev");

    nextBtn.addEventListener("click", (e) => {

        e.preventDefault();

        if (!pageFlip) return;

        const current = pageFlip.getCurrentPageIndex();
        const total = pageFlip.getPageCount();

        if (current < total - 1) {

            pageFlip.update();
            pageFlip.flipNext();

        }

    });

    prevBtn.addEventListener("click", (e) => {

        e.preventDefault();

        if (!pageFlip) return;

        const current = pageFlip.getCurrentPageIndex();

        if (current > 0) {

            pageFlip.update();
            pageFlip.flipPrev();

        }

    });
}

/* Fix focus issue when clicking outside */

document.addEventListener("click", () => {

    if (pageFlip) {

        pageFlip.update();

    }

});

/* Start loading PDF */

loadPDF();