/* ============================================================
 *  渲染脚本：读取 data.js 中的 SITE 对象并填充页面
 *  一般无需修改本文件
 * ============================================================ */

const $ = (id) => document.getElementById(id);

function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
}

function badge(p) {
  return (p.badges || []).map(([t, type]) =>
    `<span class="badge b-${type}">${t}</span>`).join(" ");
}

function renderPapers(container, list) {
  container.innerHTML = "";
  list.forEach(p => {
    const li = el("li");
    if (p.report) li.classList.add("report");
    const journalLine = p.journal ? `<em>${p.journal}</em>${p.year ? " (" + p.year + ")" : ""}.` : "";
    li.innerHTML = `
      <p class="ptitle">${p.title}</p>
      <p class="pmeta">${journalLine} ${badge(p)} ${p.meta || ""}</p>`;
    container.appendChild(li);
  });
}

function render() {
  const s = SITE;

  // 头部
  $("navName").textContent = s.profile.name;
  $("navEn").textContent = "·" + s.profile.enName;
  $("photo").src = s.profile.photo;
  $("photo").alt = s.profile.name + " 证件照";
  $("hName").textContent = s.profile.name;
  $("hEn").textContent = s.profile.enName;
  $("hRole").textContent = s.profile.role;
  $("hAffil").textContent = s.profile.affiliation;
  $("hBio").textContent = s.profile.bio;
  $("hMail").href = "mailto:" + s.profile.email;
  $("footName").textContent = s.profile.name;
  document.title = s.profile.title || `${s.profile.name} · 个人主页 | ${s.profile.enName}`;

  // 统计
  $("hStats").innerHTML = s.profile.stats.map(st =>
    `<div><span class="num">${st.num}</span><span class="lab">${st.lab}</span></div>`).join("");

  // 基本信息
  $("infoKV").innerHTML = s.info.map(i =>
    `<li><span>${i.k}</span><b>${i.v}</b></li>`).join("");

  // 学术服务
  $("serviceList").innerHTML = s.service.map(t => `<li>${t}</li>`).join("");

  // 教育 / 工作
  $("eduTimeline").innerHTML = s.education.map(e => `
    <div class="tl-item">
      <div class="tl-dot"></div>
      <div class="tl-date">${e.date}</div>
      <div class="tl-body">
        <h3>${e.school} · ${e.degree}</h3>
        ${e.note ? `<p>${e.note}</p>` : ""}
      </div>
    </div>`).join("");

  // 研究方向
  $("researchCards").innerHTML = s.research.map(r => `
    <div class="card">
      <div class="card-ico">${r.icon}</div>
      <h3>${r.title}</h3>
      <p>${r.desc}</p>
    </div>`).join("");

  // 论文
  renderPapers($("pubList"), s.publicationsPublished);
  renderPapers($("workList"), s.publicationsWorking);

  // 项目
  $("projList").innerHTML = s.projects.map(p =>
    `<li><span class="tag">${p.tag}</span>${p.text}</li>`).join("");

  // 荣誉
  $("honorList").innerHTML = s.honors.map(h => `
    <div class="honor"><span class="hy">${h.year}</span><p>${h.text}</p></div>`).join("");

  // 调研经历
  $("expList").innerHTML = s.experience.map(t => `<li>${t}</li>`).join("");

  // 联系方式
  $("contactList").innerHTML = `
    <li>📧 邮箱：<a href="mailto:${s.contact.email}">${s.contact.email}</a></li>
    <li>📱 电话：<a href="tel:${s.contact.phone.replace(/-/g, "")}">${s.contact.phone}</a></li>
    <li>🏫 单位：${s.contact.unit}</li>`;
}

/* ===================== 交互 ===================== */
// 深色模式
const themeToggle = $("themeToggle");
const saved = localStorage.getItem("theme");
if (saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
  document.documentElement.setAttribute("data-theme", "dark");
  themeToggle.textContent = "☀️";
}
themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  if (isDark) {
    document.documentElement.removeAttribute("data-theme");
    themeToggle.textContent = "🌙";
    localStorage.setItem("theme", "light");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggle.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  }
});

// 移动端菜单
const menuBtn = $("menuBtn");
const navLinks = $("navLinks");
menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => navLinks.classList.remove("open")));

// 导航高亮
const sections = [...document.querySelectorAll("section[id]")];
const linkMap = {};
navLinks.querySelectorAll("a").forEach(a => { linkMap[a.getAttribute("href").slice(1)] = a; });
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      Object.values(linkMap).forEach(l => l.classList.remove("active"));
      linkMap[e.target.id]?.classList.add("active");
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach(s => spy.observe(s));

// 返回顶部
const backTop = $("backTop");
backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
window.addEventListener("scroll", () => backTop.classList.toggle("show", window.scrollY > 500));

// 年份
$("year").textContent = new Date().getFullYear();

// 启动渲染
render();
