import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {start} from "./lib/hub";
import "./styles.css";

start().then(()=>import("./App")).then(({App})=>{
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

}).catch(()=>{
  const box=document.getElementById("root")!
  box.textContent="暂时无法验证 GitHub 数据，请检查网络后重试。"
  const button=document.createElement("button")
  button.textContent="重新加载"
  button.onclick=()=>location.reload()
  box.append(button)
})
