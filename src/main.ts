import './style.css'
import * as resvg from '@resvg/resvg-wasm';


const QR_CODE = 'https://ik.imagekit.io/cliqdev/qrcode/132/yHe9fwYhIz.svg';


// 1) Init WASM (top-level await is fine in Vite)
await resvg.initWasm(
  fetch(new URL('@resvg/resvg-wasm/index_bg.wasm', import.meta.url))
);

const convertBtn = document.getElementById('convert-svg-btn');

convertBtn?.addEventListener('click', async () => {
  const svgStr = await fetchSvg();
  console.log(svgStr)
  svgToPng(svgStr);
})


const fetchSvg = async () => {

  const data = await fetch(QR_CODE);
  const svgStr = await data.text();

  return svgStr;
}


const svgToPng = (svg: string) => {
  const renderer = new resvg.Resvg(svg, {
    // optional: scale/fit
    // fitTo: { mode: 'width', value: 512 },
  })
  const pngData = renderer.render()
  const pngBytes = pngData.asPng()

  //@ts-ignore
  const blobUrl = URL.createObjectURL(new Blob([pngBytes], { type: 'image/png' }))
  const a = document.createElement('a')
  a.href = blobUrl
  a.download = 'qr-code.png'
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(blobUrl)
}

fetchSvg()