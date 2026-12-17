"use strict";
const $ = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const asset = "assets/optimized/";
const year=$("#year");
const nowYear=String(new Date().getFullYear());
if(year.textContent!==nowYear)year.textContent=nowYear;
function measurePage() {
$("main").classList.add("measured");
}
if (location.hash) measurePage();
document.addEventListener("click", event => {
if (event.target.closest('a[href^="#"]')) measurePage();
}, true);
const menu = $("#menu");
function setMenu(open) {
menu.setAttribute("aria-expanded", open);
menu.textContent = open ? "×" : "☰";
}
menu.onclick = () => setMenu(menu.getAttribute("aria-expanded") !== "true");
for (const event of ["click", "focusin"]) {
document.addEventListener(event, (e) => {
if (
menu.getAttribute("aria-expanded") === "true" &&
!e.target.closest("#menu, #nav")
)
setMenu(false);
});
}
$("#nav").onclick = () => setMenu(false);
document.addEventListener("keydown", (e) => {
if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
setMenu(false);
menu.focus();
}
});
matchMedia("(max-width:1140px)").onchange = () => setMenu(false);
const links = all("#nav a");
const targets = links.map((a) => $(a.hash));
let current;
const progress=$("#progress");
function highlight() {
if(scrollY<=0 && !location.hash){
progress.style.transform="scaleX(0)";
current?.removeAttribute("aria-current");
current=undefined;
return;
}
const height = Math.max(
1,
document.documentElement.scrollHeight - innerHeight,
);
const offsets = targets.map((el) => el.getBoundingClientRect().top);
const latest = Math.max(...offsets.filter((top) => top <= innerHeight * 0.4));
const active = links[offsets.indexOf(latest)];
progress.style.transform =
"scaleX(" + Math.min(1, scrollY / height) + ")";
if (active === current) return;
current?.removeAttribute("aria-current");
active?.setAttribute("aria-current", "location");
current = active;
}
let pendingFrame = false;
function scheduleHighlight() {
if (pendingFrame || (!scrollY && !current && !location.hash && !progress.style.transform)) return;
pendingFrame = true;
requestAnimationFrame(() => {
pendingFrame = false;
highlight();
});
}
addEventListener("scroll", scheduleHighlight, { passive: true });
addEventListener("resize", scheduleHighlight, { passive: true });
if (location.hash) addEventListener("load", highlight);
const poster=$(".poster");
function restorePoster(){
if (poster.currentSrc.endsWith("poster.webp")) return;
for (const source of all(".film picture source")) source.remove();
poster.src=asset+"poster.webp";
}
poster.addEventListener("error",restorePoster,{once:true});
if(poster.complete && !poster.naturalWidth) restorePoster();
const video = $("video");
const play = $("#play");
const still = $(".film .portrait");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const slides = [
null,
["bridal", "Bridal portrait in red and gold"],
["bride2", "Classic bridal makeup"],
];
let slide = 0;
let autoplay = !motion.matches && !navigator.connection?.saveData;
let visible = false;
let filmReady = false;
window.addEventListener(
"load",
() => {
const startFilm = () => {
filmReady = true;
syncPlayback();
};
setTimeout(() => {
if ("requestIdleCallback" in window) requestIdleCallback(startFilm, { timeout: 300 });
else startFilm();
}, 800);
},
{ once: true },
);
video.onplaying = () => video.classList.add("ready");
function syncPlayback() {
if (
!filmReady ||
slide ||
!autoplay ||
!visible ||
document.hidden ||
$("dialog[open]")
) {
video.pause();
return;
}
if (!video.src) video.src = asset + "film.mp4";
video.play().catch((error) => {
if (error.name !== "AbortError") autoplay = false;
});
}
function updatePlay() {
play.textContent = video.paused ? "▶" : "Ⅱ";
play.setAttribute("aria-label", video.paused ? "Play film" : "Pause film");
}
video.onplay = video.onpause = updatePlay;
video.onerror = () => {
video.classList.remove("ready");
play.hidden = true;
};
play.onclick = () => {
filmReady = true;
visible = true;
autoplay = video.paused;
syncPlayback();
};
motion.onchange = () => {
if (motion.matches) autoplay = false;
syncPlayback();
};
document.addEventListener("visibilitychange", syncPlayback);
function changeSlide(delta) {
slide = (slide + delta + slides.length) % slides.length;
$("#hero output").textContent = "0" + (slide + 1) + " / 03";
video.hidden = !!slide;
play.hidden = !!slide || !!video.error;
still.hidden = !slide;
if (slide) {
still.src = asset + slides[slide][0] + "900.webp";
still.alt = slides[slide][1];
}
syncPlayback();
}
$("#hero .next").onclick = () => changeSlide(1);
$("#hero .prev").onclick = () => changeSlide(-1);
new IntersectionObserver(([entry]) => {
visible = entry.isIntersecting;
syncPlayback();
}).observe($("#hero"));
const viewer = $("#viewer");
const booking = $("#booking");
for (const dialog of [viewer, booking, $("#artist")]) {
dialog.querySelector(".close").onclick = () => dialog.close();
dialog.onclick = (e) => {
if (e.target !== dialog) return;
const box = dialog.getBoundingClientRect();
if (
e.clientX < box.left ||
e.clientX > box.right ||
e.clientY < box.top ||
e.clientY > box.bottom
)
dialog.close();
};
dialog.onclose = syncPlayback;
}
function openDialog(dialog) {
dialog.showModal();
dialog.scrollTop = 0;
syncPlayback();
}
const covers = document.querySelectorAll(".card img, .mosaic img, .collection img, .artist img");
function warmCover(img) {
img.loading = "eager";
img.decode?.().catch(() => {});
}
const near = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
for (const {target, isIntersecting} of entries) {
if (!isIntersecting) continue;
near.unobserve(target);
warmCover(target);
}
}, { rootMargin: "550px 0px" }) : null;
for (const img of covers) {
const recover = () => {
if (img.dataset.retried) return;
img.dataset.retried = "true";
const url = img.currentSrc || img.src;
const other = url.includes("/mid/") ? url.replace("/mid/","/").replace(".webp","900.webp") : url.endsWith("480.webp") ? url.replace(/480\.webp$/, "900.webp") :
url.endsWith("900.webp") ? url.replace(/900\.webp$/, "480.webp") :
url.includes("-small.webp") ? url.replace("-small.webp", "-card.webp") :
url.replace("-card.webp", "-small.webp");
img.removeAttribute("srcset");
img.src = other;
};
img.addEventListener("error", recover, {once: true});
if(img.complete && !img.naturalWidth) recover();
near?.observe(img);
}
const cards = all(".mosaic button");
for (const filter of all("#filters button")) {
filter.onclick = () => {
for (const button of all("#filters button"))
button.setAttribute("aria-pressed", button === filter);
for (const card of cards)
card.hidden = !["All", card.dataset.group].includes(filter.textContent);
};
}
const photo = $("#photo");
const thumbs = $("#thumbs");
let photos = [];
let index = 0;
function render(i) {
index = (i + photos.length) % photos.length;
const { id, label, category } = photos[index];
photo.src =
photos[index].src ||
asset +
id +
(id !== "juhi" && innerWidth * devicePixelRatio > 900 ? 1600 : 900) +
".webp";
photo.alt = label;
$("#viewer output").textContent = index + 1 + " / " + photos.length;
if (thumbs.hidden) {
$("#caption").textContent = label;
const services = {
Bridal: "Bridal Makeup",
Hair: "Hair Styling",
Party: "Party Makeup",
Skincare: "Skincare",
Portfolio: "Portfolio Studio",
};
$("#viewer .panel [data-book]").dataset.book = services[category] || "";
}
all("#thumbs button").forEach((button, n) => {
if (n === index) button.setAttribute("aria-current", "true");
else button.removeAttribute("aria-current");
});
}
function showPhotos(items, start, article) {
photos = items;
const service = article?.dataset.name;
$("#caption").textContent = service || "";
$("#kind").textContent = article ? "Signature Service" : "Portfolio";
$("#viewer .panel p").textContent = article?.dataset.description || "";
$("#terms").textContent = article
? (article.dataset.duration
? "Duration · " + article.dataset.duration + " / "
: "") +
"Pricing · " +
(service === "Makeup Academy" ? "Contact Us" : "On Request")
: "";
$("#viewer .panel [data-book]").dataset.book = service || "";
$("#viewer .controls").hidden = items.length < 2;
thumbs.replaceChildren();
thumbs.hidden = !article;
if (article)
items.forEach(({ id }, i) => {
const button = document.createElement("button");
const image = new Image();
image.alt = "View " + service + " photo " + (i + 1);
image.src = asset + "thumbs/" + id + ".webp";
button.append(image);
button.onclick = () => render(i);
thumbs.append(button);
});
render(start);
openDialog(viewer);
}
for (const card of cards) {
card.onclick = () => {
const filtered = cards.filter((item) => !item.hidden);
showPhotos(
filtered.map((item) => ({
id: item.dataset.image,
category: item.dataset.group,
label: item.querySelector("img").alt,
})),
filtered.indexOf(card),
);
};
}
for (const article of all("[data-images]")) {
article.querySelector("button").onclick = () => {
const label = article.dataset.name;
showPhotos(
article.dataset.images
.split(" ")
.map((id, i) => ({ id, label: label + " " + (i + 1) })),
0,
article,
);
};
}
$("#viewer .prev").onclick = () => render(index - 1);
$("#viewer .next").onclick = () => render(index + 1);
viewer.onkeydown = (e) => {
if (e.key === "ArrowLeft") render(index - 1);
if (e.key === "ArrowRight") render(index + 1);
};
let startX;
photo.onpointerdown = (e) => {
startX = e.clientX;
};
photo.onpointerup = (e) => {
if (Math.abs(startX - e.clientX) > 50)
render(index + Math.sign(startX - e.clientX));
};
const form = $("form");
const { client, phone, service, day, slot, notes } = form.elements;
const fallback = $("#fallback");
function indiaNow() {
return new Date(Date.now() + 330 * 60000).toISOString();
}
for (const button of all("[data-book]")) {
button.onclick = () => {
if (viewer.open) viewer.close();
if ($("#artist").open) $("#artist").close();
form.elements.artist.value = button.hasAttribute("data-founder")
? "Heena Khan"
: "";
$("#experience").textContent = button.dataset.package || "";
$("#experience").hidden = !button.dataset.package;
setMenu(false);
service.value = button.dataset.book;
slot.setCustomValidity("");
updateSlots();
fallback.hidden = true;
openDialog(booking);
};
}
function updateSlots() {
const now = indiaNow();
day.min = now.slice(0, 10);
for (const option of slot.options)
option.disabled =
!!option.value &&
!!day.value &&
day.value + "T" + option.value <= now.slice(0, 16);
if (slot.selectedOptions[0]?.disabled) slot.value = "";
}
form.oninput = (event) => {
if (event.target === day) updateSlots();
if (event.target === service) $("#experience").hidden = true;
for (const field of [client, phone, slot]) field.setCustomValidity("");
fallback.hidden = true;
};
form.onsubmit = (event) => {
event.preventDefault();
const number = phone.value.replace(/[\s()-]/g, "").replace(/^\+91/, "");
const now = indiaNow();
day.min = now.slice(0, 10);
client.setCustomValidity(
/\p{L}/u.test(client.value) ? "" : "Enter your name.",
);
phone.setCustomValidity(
/^[6-9]\d{9}$/.test(number)
? ""
: "Enter a 10-digit Indian mobile number, with or without +91.",
);
slot.setCustomValidity(
day.value + "T" + slot.value <= now.slice(0, 16)
? "Choose a future time in India."
: "",
);
if (!form.reportValidity()) return;
const message = [
"Hello House of Heena! I would like to request an appointment.",
"Name: " + client.value.trim(),
"Phone: +91 " + number,
"Service: " + service.value,
!$("#experience").hidden &&
"Bridal experience: " + $("#experience").textContent,
form.elements.artist.value &&
"Preferred artist: " + form.elements.artist.value,
"Date: " + day.value.split("-").reverse().join("/"),
"Time: " + slot.value + " IST",
notes.value.trim() && "Notes: " + notes.value.trim(),
"Please confirm availability. Thank you.",
]
.filter(Boolean)
.join("\n");
fallback.href =
"https://wa.me/916299534330?text=" + encodeURIComponent(message);
fallback.hidden = false;
const submit = form.querySelector("button");
submit.disabled = true;
window.open(fallback.href, "_blank", "noopener,noreferrer");
setTimeout(() => {
submit.disabled = false;
}, 1800);
};
for (const link of all("[data-service]")) {
link.onclick = () => all(".card")[Number(link.dataset.service)].click();
}
$(".artist").onclick = () => {
const image=$("#artist img");
if(!image.hasAttribute("src")) image.src=image.dataset.src;
openDialog($("#artist"));
};
$("#map button").onclick = () => {
const embed = document.createElement("iframe");
embed.title = "House of Heena location";
embed.src =
"https://www.google.com/maps?q=Muskan+Market+Chunauti+Kuan+Phulwari+Sharif+Patna+Bihar+801505&output=embed";
$("#map").replaceChildren(embed);
};
const groups = all(".collection");
const back = $("#back");
const galleryTitle = $("#group");
const grid = $("#photos");
let parent = -1;
function navigateCollection(n) {
const group = groups[n];
const isLeaf = n > 0;
parent = n >= 5 ? 0 : -1;
back.hidden = n === -1;
back.textContent =
parent === 0 ? "← Back to Bridal Collections" : "← Back to Gallery";
galleryTitle.textContent =
n === -1
? "Gallery Collections"
: n === 0
? "Bridal Collections"
: group.dataset.title;
groups.forEach((item, i) => {
item.hidden = isLeaf || (n === 0) !== i >= 5;
});
$("#collections").hidden = isLeaf;
grid.hidden = !isLeaf;
grid.replaceChildren();
if (isLeaf) {
const items = group.dataset.photos.split(",").map((id, i) => ({
src:
asset +
"collections/" +
id +
([4, 31].includes(Number(id)) ? ".webp" : ".jpeg"),
cover: asset + "collections/" + id + "-card.webp",
category: parent === 0 ? "Bridal" : group.dataset.title,
label: group.dataset.title + " · " + (i + 1),
}));
items.forEach((item, i) => {
const button = document.createElement("button");
const image = new Image();
image.alt = item.label;
image.loading = i<2?"eager":"lazy";
image.decoding = "async";
image.sizes = "(max-width:620px) 44vw, (max-width:1050px) 43vw, 30vw";
image.srcset = item.cover.replace("-card.webp","-small.webp") + " 320w, " + item.cover + " 600w";
image.src = item.cover;
button.append(image);
button.onclick = () => showPhotos(items, i);
grid.append(button);
});
}
galleryTitle.focus({ preventScroll: true });
$("#browse").scrollIntoView({ block: "start", behavior: "instant" });
}
groups.forEach((group, i) => (group.onclick = () => navigateCollection(i)));
back.onclick = () => navigateCollection(parent);
if (!motion.matches) {
const counters=all("[data-count]");
const statsObserver = new IntersectionObserver(([entry]) => {
if (!entry.isIntersecting) return;
statsObserver.disconnect();
const start = performance.now();
function count(time) {
const ratio = Math.max(0, Math.min(1, (time - start) / 850));
for (const node of counters) {
const value = Math.ceil(Number(node.dataset.count) * ratio) + "+";
if (node.textContent !== value) node.textContent = value;
}
if (ratio < 1) requestAnimationFrame(count);
}
requestAnimationFrame(count);
});
statsObserver.observe($(".stats"));
}