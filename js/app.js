let allChapters = [];
let generalChapters = [];
let workbookChapters = [];
let textbookChapters = [];
let sectionsMap = {};

function buildDataModel() {
    let globalIndex = 1;
    const getNextIndex = () => globalIndex++;

    tocData.forEach(sec => {
        const sectionName = sec.title;
        sectionsMap[sectionName] = [];

        sec.sublist.forEach(subItem => {
            const subId = `audio_${getNextIndex()}`;
            const isObj = typeof subItem === 'object' && subItem !== null && !Array.isArray(subItem);
            const rawTitle = isObj ? subItem.title : subItem;
            const rangeMatch = typeof rawTitle === 'string' ? rawTitle.match(/(\d+)(?:과)?\s*~\s*(\d+)과/) : null;

            if (isObj && subItem.sublist) {
                const group = { title: rawTitle.replace(/\([^)]*\)/, '').trim(), items: [] };
                const allPlayId = `audio_${getNextIndex()}`;
                const allPlayObj = { id: allPlayId, title: rawTitle, shortTitle: rawTitle, playlist: subItem.playlist || null, audioFile: subItem.playlist ? null : `${allPlayId}.mp3`, section: sectionName, groupTitle: group.title, isAllPlay: true };
                allChapters.push(allPlayObj); group.items.push(allPlayObj);

                subItem.sublist.forEach(nestedItem => {
                    if (typeof nestedItem === 'object' && nestedItem !== null && nestedItem.sublist) {
                        const deepAllId = `audio_${getNextIndex()}`;
                        const deepAllObj = { id: deepAllId, title: nestedItem.title, shortTitle: nestedItem.title, playlist: nestedItem.playlist || null, audioFile: nestedItem.playlist ? null : `${deepAllId}.mp3`, section: sectionName, groupTitle: group.title, isAllPlay: true };
                        allChapters.push(deepAllObj); group.items.push(deepAllObj);

                        nestedItem.sublist.forEach(deepItem => {
                            const dId = `audio_${getNextIndex()}`;
                            const dTitle = typeof deepItem === 'object' ? deepItem.title : deepItem;
                            const dObj = { id: dId, title: `${rawTitle} > ${nestedItem.title} > ${dTitle}`, shortTitle: dTitle, playlist: (typeof deepItem === 'object' && deepItem.playlist) ? deepItem.playlist : null, audioFile: (typeof deepItem === 'object' && deepItem.playlist) ? null : `${dId}.mp3`, section: sectionName, groupTitle: group.title };
                            allChapters.push(dObj); group.items.push(dObj);
                        });
                    } else {
                        const dId = `audio_${getNextIndex()}`;
                        const dTitle = typeof nestedItem === 'object' ? nestedItem.title : nestedItem;
                        const dObj = { id: dId, title: `${rawTitle} > ${dTitle}`, shortTitle: dTitle, playlist: (typeof nestedItem === 'object' && nestedItem.playlist) ? nestedItem.playlist : null, audioFile: (typeof nestedItem === 'object' && nestedItem.playlist) ? null : `${dId}.mp3`, section: sectionName, groupTitle: group.title };
                        allChapters.push(dObj); group.items.push(dObj);
                    }
                });
                sectionsMap[sectionName].push(group);
            } else if (rangeMatch) {
                const startNum = parseInt(rangeMatch[1], 10);
                const endNum = parseInt(rangeMatch[2], 10);
                const formattedTitle = rawTitle.replace(/^(\d+)~(\d+)과$/, "$1과~$2과");
                const group = { title: formattedTitle, items: [] };

                for (let i = startNum; i <= endNum; i++) {
                    const preItems = [];
                    if (rawTitle === "41~60과" && i === 51) preItems.push("복습 1 서문");
                    if (rawTitle === "81~100과" && i === 81) preItems.push("복습 2 서문");
                    if (rawTitle === "101~120과" && i === 111) preItems.push("복습 3 서문");
                    if (rawTitle === "141~160과" && i === 141) preItems.push("복습 4 서문");
                    if (rawTitle === "161~180과" && i === 171) preItems.push("복습 5 서문");
                    if (rawTitle === "181~200과" && i === 181) preItems.push("연습서 181~200 서문");
                    if (rawTitle === "201~220과" && i === 201) preItems.push("복습 6 서문");
                    if (rawTitle === "221~240과" && i === 221) { preItems.push("2부 서문"); preItems.push("1. 용서란 무엇인가? (221~230과 주제)"); }
                    if (rawTitle === "221~240과" && i === 231) preItems.push("2. 구원이란 무엇인가? (231~240과 주제)");
                    if (rawTitle === "241~260과" && i === 241) preItems.push("3. 세상이란 무엇인가? (241~250과 주제)");
                    if (rawTitle === "241~260과" && i === 251) preItems.push("4. 죄란 무엇인가? (251~260과 주제)");
                    if (rawTitle === "261~280과" && i === 261) preItems.push("5. 육체란 무엇인가? (261~270과 주제)");
                    if (rawTitle === "261~280과" && i === 271) preItems.push("6. 그리스도란 무엇인가? (271~280과 주제)");
                    if (rawTitle === "281~300과" && i === 281) preItems.push("7. 성령이란 무엇인가? (연습서281~290과)");
                    if (rawTitle === "281~300과" && i === 291) preItems.push("8. 실재세상이란 무엇인가? (291~300과 주제)");
                    if (rawTitle === "301~320과" && i === 301) preItems.push("9. 재림이란 무엇인가? (301~310과 주제)");
                    if (rawTitle === "301~320과" && i === 311) preItems.push("10. 최후의 심판은 무엇인가? (311~320과 주제)");
                    if (rawTitle === "321~340과" && i === 321) preItems.push("11. 창조물이란 무엇인가? (321~330과 주제)");
                    if (rawTitle === "321~340과" && i === 331) preItems.push("12. 에고란 무엇인가? (331~340과 주제)");
                    if (rawTitle === "341~360과" && i === 341) preItems.push("13. 기적이란 무엇인가? (341~350과 주제)");
                    if (rawTitle === "341~360과" && i === 351) preItems.push("14. 나는 무엇인가? (351~360과 주제)");
                    if (rawTitle === "361~365과" && i === 361) preItems.push("마지막과 서문");

                    preItems.forEach(pTitle => {
                        const pId = `audio_${getNextIndex()}`;
                        const pObj = { id: pId, title: pTitle, shortTitle: pTitle, audioFile: `${pId}.mp3`, section: sectionName, groupTitle: group.title };
                        allChapters.push(pObj); group.items.push(pObj);
                    });

                    if (i >= 362 && i <= 365) continue;
                    const lessonTitle = i === 361 ? "제361과~365과" : `제${i}과`;
                    const lessonId = `audio_${getNextIndex()}`;
                    const isDual = [72, 73, 75, 76, 78, 79].includes(i);
                    const lObj = { id: lessonId, title: lessonTitle, shortTitle: lessonTitle, playlist: isDual ? [`${lessonId}_1.mp3`, `${lessonId}_2.mp3`] : null, audioFile: isDual ? null : `${lessonId}.mp3`, section: sectionName, groupTitle: group.title };
                    allChapters.push(lObj); group.items.push(lObj);
                }
                sectionsMap[sectionName].push(group);
            } else {
                const singleObj = { id: subId, title: rawTitle, shortTitle: rawTitle, playlist: (isObj && subItem.playlist) ? subItem.playlist : null, audioFile: (isObj && subItem.playlist) ? null : `${subId}.mp3`, section: sectionName, groupTitle: rawTitle };
                allChapters.push(singleObj);
                sectionsMap[sectionName].push({ title: rawTitle, items: [singleObj] });
            }
        });
    });

    allChapters.forEach(ch => {
        if (ch.section === "연습서 1부" || ch.section === "연습서 2부") workbookChapters.push(ch);
        else { generalChapters.push(ch); if (ch.section === "교과서") textbookChapters.push(ch); }
    });
}

let activeSection = "교과서", activeGroupIdx = 0, currentOpenedReadId = null, playingChapterId = null, currentPlaylist = [], currentPlaylistIndex = 0, activeGeminiType = 'general';
let returnWorkbookId = null;
let sidebarTooltipEl = null;
let pinnedTooltipKey = null;

const audioFileStatusCache = new Map();
const audioFileProbePromises = new Map();
const chapterAudioStatusCache = new Map();
let currentChapterHasAudio = true;

const inlinePlayerBarEl = document.getElementById('inline-player-bar');
const readAudioPlayer = document.getElementById('read-audio-player');
const playBtnEl = document.getElementById('audio-play-btn');
const pauseBtnEl = document.getElementById('audio-pause-btn');
const stopBtnEl = document.getElementById('audio-stop-btn');
const prevTrackBtnEl = document.getElementById('audio-prev-track-btn');
const nextTrackBtnEl = document.getElementById('audio-next-track-btn');
const backwardBtnEl = document.getElementById('audio-backward-btn');
const forwardBtnEl = document.getElementById('audio-forward-btn');
const currentTimeEl = document.getElementById('audio-current-time');
const durationEl = document.getElementById('audio-duration');
const progressBarEl = document.getElementById('audio-progress-bar');
const progressSliderEl = document.getElementById('audio-progress-slider');
const playerStatusText = document.getElementById('player-status-text');
const returnAudioBtn = document.getElementById('return-audio-btn');

function buildAudioSrc(filename) { return `./audio/${filename}`; }
function syncSectionActiveUI() { document.querySelectorAll('.folder-tab-btn').forEach(b => b.classList.toggle('active', b.dataset.section === activeSection)); }

function isWorkbookReviewLesson(ch) {
    if (!ch || ch.section !== '연습서 1부') return false;
    const match = String(ch.title || ch.shortTitle || '').match(/^제(\d+)과$/);
    if (!match) return false;
    const num = parseInt(match[1], 10);
    return (num >= 51 && num <= 60) || (num >= 81 && num <= 90) || (num >= 111 && num <= 120);
}

function isWorkbookReviewPreface(ch) {
    if (!ch) return false;
    const label = String(ch.shortTitle || ch.title || '').trim();
    return label === '복습 1 서문' || label === '복습 2 서문' || label === '복습 3 서문';
}

function isWorkbookDedupePrefaceOrTopic(ch) {
    if (!ch) return false;
    const label = String(ch.shortTitle || ch.title || '').trim();
    if ([
        '복습 4 서문',
        '복습 5 서문',
        '연습서 181~200 서문',
        '복습 6 서문',
        '2부 서문',
        '마지막과 서문'
    ].includes(label)) return true;

    return /^(?:[1-9]|1[0-4])\.\s+.+이란\s+무엇인가\??/.test(label);
}

function getChapterAudioFiles(ch) {
    if (!ch) return [];
    if (Array.isArray(ch.playlist) && ch.playlist.length > 0) return ch.playlist.filter(Boolean);
    if (ch.audioFile) return [ch.audioFile];
    return [];
}

function probeAudioWithElement(src, timeoutMs = 3000) {
    return new Promise(resolve => {
        const probeEl = document.createElement('audio');
        probeEl.preload = 'metadata';
        let settled = false;

        const finish = ok => {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            probeEl.removeAttribute('src');
            probeEl.load();
            resolve(ok);
        };

        const timer = setTimeout(() => finish(false), timeoutMs);
        probeEl.addEventListener('loadedmetadata', () => finish(true), { once: true });
        probeEl.addEventListener('canplay', () => finish(true), { once: true });
        probeEl.addEventListener('error', () => finish(false), { once: true });
        probeEl.src = src;
        probeEl.load();
    });
}

async function probeAudioFile(filename) {
    if (!filename) return false;
    if (audioFileStatusCache.has(filename)) return audioFileStatusCache.get(filename);
    if (audioFileProbePromises.has(filename)) return audioFileProbePromises.get(filename);

    const src = buildAudioSrc(filename);
    const promise = (async () => {
        try {
            const headRes = await fetch(src, { method: 'HEAD', cache: 'no-store' });
            if (headRes.ok) {
                audioFileStatusCache.set(filename, true);
                return true;
            }
            if (headRes.status === 405 || headRes.status === 501 || headRes.status === 403) {
                const getRes = await fetch(src, { method: 'GET', headers: { Range: 'bytes=0-1' }, cache: 'no-store' });
                if (getRes.ok || getRes.status === 206) {
                    audioFileStatusCache.set(filename, true);
                    return true;
                }
            }
        } catch (e) {
            // 네트워크/프로토콜 제약 시 오디오 엘리먼트 폴백 확인
        }

        const mediaOk = await probeAudioWithElement(src);
        audioFileStatusCache.set(filename, mediaOk);
        audioFileProbePromises.delete(filename);
        return mediaOk;
    })();

    audioFileProbePromises.set(filename, promise);
    return promise;
}

async function checkChapterAudioAvailability(ch) {
    if (!ch) return false;
    if (chapterAudioStatusCache.has(ch.id)) return chapterAudioStatusCache.get(ch.id);

    const files = getChapterAudioFiles(ch);
    if (files.length === 0) {
        chapterAudioStatusCache.set(ch.id, false);
        return false;
    }

    const results = await Promise.all(files.map(probeAudioFile));
    const hasAny = results.some(Boolean);
    chapterAudioStatusCache.set(ch.id, hasAny);
    return hasAny;
}

function setPlayerBarDisabled(disabled, statusLabel = '대기 중') {
    currentChapterHasAudio = !disabled;
    if (inlinePlayerBarEl) inlinePlayerBarEl.classList.toggle('is-disabled', disabled);
    [playBtnEl, pauseBtnEl, stopBtnEl, prevTrackBtnEl, nextTrackBtnEl, backwardBtnEl, forwardBtnEl, progressSliderEl].forEach(el => {
        if (!el) return;
        el.disabled = disabled;
        el.setAttribute('aria-disabled', disabled ? 'true' : 'false');
    });
    if (disabled) {
        readAudioPlayer.pause();
        playBtnEl.style.display = 'inline-flex';
        pauseBtnEl.style.display = 'none';
        currentTimeEl.textContent = "00:00";
        durationEl.textContent = "00:00";
        progressBarEl.style.width = "0%";
        progressSliderEl.value = 0;
    }
    playerStatusText.textContent = statusLabel;
}

function applyAudioBadgeStateToSidebar(itemsToShow) {
    const listEl = document.getElementById('sidebar-list');
    if (!listEl) return;
    const rows = listEl.querySelectorAll('.sidebar-item');
    itemsToShow.forEach((ch, idx) => {
        const badge = rows[idx]?.querySelector('.item-num-badge');
        if (!badge) return;
        badge.classList.remove('audio-available', 'audio-missing');
        if (chapterAudioStatusCache.has(ch.id)) {
            badge.classList.add(chapterAudioStatusCache.get(ch.id) ? 'audio-available' : 'audio-missing');
        }
    });
}

function getChapterAudioNumbers(ch) {
    if (!ch) return [];
    const files = getChapterAudioFiles(ch);
    const items = [];
    const seen = new Set();

    files.forEach(fname => {
        const code = String(fname).replace(/\.mp3$/i, '').trim();
        if (!code || seen.has(code)) return;
        seen.add(code);
        items.push({
            code,
            available: audioFileStatusCache.has(fname) ? audioFileStatusCache.get(fname) : null
        });
    });

    if (items.length === 0 && ch.id) {
        items.push({ code: ch.id, available: false });
    }
    return items;
}

function ensureSidebarTooltip() {
    if (sidebarTooltipEl) return sidebarTooltipEl;
    const el = document.createElement('div');
    el.id = 'sidebar-hover-tooltip';
    el.className = 'sidebar-hover-tooltip';
    el.setAttribute('role', 'tooltip');
    document.body.appendChild(el);
    sidebarTooltipEl = el;
    return el;
}

function positionSidebarTooltip(clientX, clientY) {
    const el = ensureSidebarTooltip();
    const pad = 12;
    const offsetX = 14;
    const offsetY = 12;
    const rect = el.getBoundingClientRect();
    let left = clientX + offsetX;
    let top = clientY + offsetY;

    if (left + rect.width > window.innerWidth - pad) left = Math.max(pad, clientX - rect.width - offsetX);
    if (top + rect.height > window.innerHeight - pad) top = Math.max(pad, clientY - rect.height - offsetY);
    if (left < pad) left = pad;
    if (top < pad) top = pad;

    el.style.left = `${left}px`;
    el.style.top = `${top}px`;
}

function renderSidebarTooltipContent(audioItems) {
    const el = ensureSidebarTooltip();
    const badges = audioItems.map(item => {
        const cls = item.available === true ? 'sidebar-hover-tooltip__code is-available' : 'sidebar-hover-tooltip__code';
        return `<span class="${cls}">${item.code}</span>`;
    }).join('');
    el.innerHTML = `<div class="sidebar-hover-tooltip__label">AUDIO ID</div><div class="sidebar-hover-tooltip__codes">${badges}</div>`;
}

function showSidebarTooltip(ch, e, options = {}) {
    const { anchorEl = null, pin = false } = options;
    if (!ch) return;
    if (window.innerWidth <= 768 && !pin) return;

    const el = ensureSidebarTooltip();
    renderSidebarTooltipContent(getChapterAudioNumbers(ch));
    el.classList.add('visible');

    if (anchorEl) {
        const rect = anchorEl.getBoundingClientRect();
        positionSidebarTooltip(rect.right, rect.top);
    } else if (e && typeof e.clientX === 'number') {
        positionSidebarTooltip(e.clientX, e.clientY);
    }

    const files = getChapterAudioFiles(ch);
    if (files.length > 0) {
        Promise.all(files.map(probeAudioFile)).then(() => {
            if (!el.classList.contains('visible')) return;
            renderSidebarTooltipContent(getChapterAudioNumbers(ch));
            if (anchorEl) {
                const rect = anchorEl.getBoundingClientRect();
                positionSidebarTooltip(rect.right, rect.top);
            }
        });
    }
}

function hideSidebarTooltip(clearPin = true) {
    if (clearPin) pinnedTooltipKey = null;
    if (!sidebarTooltipEl) return;
    sidebarTooltipEl.classList.remove('visible');
}

function scrollElementToCenter(container, target, axis = 'both', behavior = 'smooth') {
    if (!container || !target) return;
    const cRect = container.getBoundingClientRect();
    const tRect = target.getBoundingClientRect();

    if (axis === 'x' || axis === 'both') {
        const targetLeft = container.scrollLeft + (tRect.left - cRect.left) - (cRect.width / 2 - tRect.width / 2);
        container.scrollTo({ left: Math.max(0, targetLeft), behavior });
    }
    if (axis === 'y' || axis === 'both') {
        const targetTop = container.scrollTop + (tRect.top - cRect.top) - (cRect.height / 2 - tRect.height / 2);
        container.scrollTo({ top: Math.max(0, targetTop), behavior });
    }
}

function centerActiveCardInBar(behavior = 'smooth') {
    requestAnimationFrame(() => {
        const bar = document.getElementById('dark-card-bar');
        const activeBarCard = bar ? bar.querySelector('.chapter-card.active') : null;
        if (bar && activeBarCard) scrollElementToCenter(bar, activeBarCard, 'x', behavior);

        const deskSidebar = document.getElementById('desktop-group-sidebar');
        const activeDeskCard = deskSidebar ? deskSidebar.querySelector('.chapter-card.active') : null;
        if (deskSidebar && activeDeskCard) scrollElementToCenter(deskSidebar, activeDeskCard, 'y', behavior);
    });
}

function centerActiveItemInSidebar(behavior = 'smooth') {
    requestAnimationFrame(() => {
        const listEl = document.getElementById('sidebar-list');
        const activeItem = listEl ? listEl.querySelector('.sidebar-item.active') : null;
        if (listEl && activeItem) scrollElementToCenter(listEl, activeItem, 'y', behavior);
    });
}

function updateReturnWorkbookButton() {
    const btn = document.getElementById('reader-return-wb-btn');
    if (!btn) return;
    const wbCh = returnWorkbookId ? allChapters.find(c => c.id === returnWorkbookId) : null;
    if (wbCh && currentOpenedReadId !== returnWorkbookId) {
        btn.style.display = 'inline-flex';
        btn.setAttribute('aria-label', `${wbCh.shortTitle || wbCh.title}로 돌아가기`);
    } else {
        btn.style.display = 'none';
    }
}

function renderDarkCardBar() {
    const bar = document.getElementById('dark-card-bar');
    const deskSidebar = document.getElementById('desktop-group-sidebar');
    const themeClass = activeSection === '연습서 1부' ? 'theme-wb1' : activeSection === '연습서 2부' ? 'theme-wb2' : activeSection === '부록' ? 'theme-appendix' : '';
    bar.innerHTML = ''; bar.className = 'dark-card-bar' + (themeClass ? ` ${themeClass}` : '');
    deskSidebar.innerHTML = ''; deskSidebar.className = 'desktop-group-sidebar' + (themeClass ? ` ${themeClass}` : '');

    (sectionsMap[activeSection] || []).forEach((grp, idx) => {
        const onSelectGroup = () => { activeGroupIdx = idx; renderDarkCardBar(); renderSidebarList(); if (grp.items && grp.items.length > 0) selectChapter(grp.items[0].id); };
        const mBtn = document.createElement('button'); mBtn.type = 'button'; mBtn.className = 'chapter-card' + (idx === activeGroupIdx ? ' active' : ''); mBtn.innerHTML = `<div class="chapter-card-title">${grp.title}</div>`; mBtn.addEventListener('click', onSelectGroup); bar.appendChild(mBtn);
        const dBtn = document.createElement('button'); dBtn.type = 'button'; dBtn.className = 'chapter-card' + (idx === activeGroupIdx ? ' active' : ''); dBtn.innerHTML = `<div class="chapter-card-title">${grp.title}</div>`; dBtn.addEventListener('click', onSelectGroup); deskSidebar.appendChild(dBtn);
    });

    centerActiveCardInBar('auto');
}

function getSidebarDisplayTitle(ch) {
    const baseTitle = ch.shortTitle || ch.title || '';
    const isWorkbookLesson = (ch.section === '연습서 1부' || ch.section === '연습서 2부') && /^제\d+과/.test(ch.title || '');
    const reviewSuffix = isWorkbookReviewLesson(ch) && !/\(복습\)/.test(baseTitle) ? ' (복습)' : '';
    if (!isWorkbookLesson) return `${baseTitle}${reviewSuffix}`;
    const rawNote = AppStorage.getItem(ch.id + '_note');
    if (!rawNote) return `${baseTitle}${reviewSuffix}`;
    const firstLine = String(rawNote).split('\n').map(line => line.trim()).find(Boolean);
    if (!firstLine) return `${baseTitle}${reviewSuffix}`;
    const cleanedLine = firstLine.replace(/^#+\s*/, '').replace(/^제\d+과(?:~\d+과)?\s*[:.\-]?\s*/, '').trim();
    return (!cleanedLine || cleanedLine === baseTitle) ? `${baseTitle}${reviewSuffix}` : `${baseTitle}${reviewSuffix} ${cleanedLine}`;
}

function renderSidebarList() {
    hideSidebarTooltip(true);
    const listEl = document.getElementById('sidebar-list');
    const titleEl = document.getElementById('sidebar-title');
    const badgeEl = document.getElementById('sidebar-progress-badge');
    const searchQuery = (document.getElementById('sidebar-search-input').value || '').trim().toLowerCase();
    titleEl.textContent = `${activeSection} 목차`;
    const groups = sectionsMap[activeSection] || [];
    const activeGroup = groups[activeGroupIdx];
    const itemsToShow = searchQuery
        ? allChapters.filter(ch => ch.section === activeSection && (ch.title.toLowerCase().includes(searchQuery) || (ch.shortTitle && ch.shortTitle.toLowerCase().includes(searchQuery))))
        : (activeGroup ? (activeGroup.items || []) : []);
    const sectionItems = allChapters.filter(ch => ch.section === activeSection && !ch.isAllPlay);
    const checkedCount = sectionItems.filter(ch => AppStorage.getItem(ch.id + '_checked') === 'true').length;
    badgeEl.textContent = `완료 ${checkedCount} / ${sectionItems.length}`;
    listEl.innerHTML = '';
    if (itemsToShow.length === 0) { listEl.innerHTML = '<div style="padding:20px; text-align:center; color:#94A3B8; font-size:13px;">검색 결과가 없습니다.</div>'; return; }
    const headphoneSvg = `<svg class="ui-ico" style="width:14px;height:14px;color:#475569;margin-top:3px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`;
    itemsToShow.forEach((ch, idx) => {
        const isChecked = AppStorage.getItem(ch.id + '_checked') === 'true';
        const cachedStatus = chapterAudioStatusCache.get(ch.id);
        const badgeClass = cachedStatus === true ? 'audio-available' : cachedStatus === false ? 'audio-missing' : '';
        const row = document.createElement('div');
        row.className = 'sidebar-item' + (ch.id === currentOpenedReadId ? ' active' : '');
        const displayTitle = getSidebarDisplayTitle(ch);
        row.innerHTML = `<div class="item-num-badge ${badgeClass}">${String(idx + 1).padStart(2, '0')}</div><div class="item-text-wrap"><div class="item-title">${ch.isAllPlay ? `${headphoneSvg}<span>${displayTitle}</span>` : `<span>${displayTitle}</span>`}</div></div><button type="button" class="item-status-dot ${isChecked ? 'checked' : ''}" aria-label="완료 체크 토글"></button>`;
        const badgeNode = row.querySelector('.item-num-badge');
        const tooltipKey = `${ch.id}_${idx}`;
        badgeNode.addEventListener('click', e => {
            e.stopPropagation();
            if (pinnedTooltipKey === tooltipKey) {
                hideSidebarTooltip(true);
                return;
            }
            pinnedTooltipKey = tooltipKey;
            showSidebarTooltip(ch, e, { anchorEl: badgeNode, pin: true });
        });
        row.addEventListener('mouseenter', e => {
            if (pinnedTooltipKey) return;
            showSidebarTooltip(ch, e);
        });
        row.addEventListener('mousemove', e => {
            if (pinnedTooltipKey || window.innerWidth <= 768) return;
            positionSidebarTooltip(e.clientX, e.clientY);
        });
        row.addEventListener('mouseleave', () => {
            if (pinnedTooltipKey) return;
            hideSidebarTooltip(false);
        });
        row.querySelector('.item-status-dot').addEventListener('click', async (e) => { e.stopPropagation(); await toggleChapterCheck(ch.id); });
        row.addEventListener('click', () => { hideSidebarTooltip(true); selectChapter(ch.id); closeMobileDrawer(); });
        listEl.appendChild(row);
    });

    centerActiveItemInSidebar('auto');

    Promise.all(itemsToShow.map(checkChapterAudioAvailability)).then(() => {
        applyAudioBadgeStateToSidebar(itemsToShow);
    });
}

function formatNoteContent(text) {
    let processedText = text.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    processedText = processedText.replace(/(["“”])([^\s"“”][^"“”]*?[^\s"“”]|[^\s"“”])(["“”])/g, '<span style="display:block; text-align:center; color:#15803D;">$1<span style="font-weight:600; font-style:italic;">$2</span>$3</span>');
    processedText = processedText.replace(/(['‘])([^\s'‘’][^'‘’]*?[^\s'‘’]|[^\s'‘’])(['’])/g, '<span style="font-weight:600; color:#2563EB;">$1$2$3</span>');
    processedText = processedText.replace(/([\(（])([^)）]+)([\)）])/g, '<span style="color:#15803D;">$1$2$3</span>');
    return processedText.split('\n').map(line => {
        const rawText = line.trim().replace(/<[^>]*>?/gm, '');
        if (rawText.startsWith('##')) return `<span style="font-size:1.15em; font-weight:700;">${line.replace(/^\s*##\s*/, '')}</span>`;
        if (rawText.startsWith('#')) return `<span style="font-size:1.08em; font-weight:700;">${line.replace(/^\s*#\s*/, '')}</span>`;
        if (/^\s*(?:[A-Z0-9\-]+\.)+\s+/.test(rawText) || /^\s*\d+\.\s+/.test(rawText)) return `<span class="note-main-number">${line}</span>`;
        if (/^\s*(?:\([0-9a-zA-Z]+\)|[0-9a-zA-Z]+\))\s+/.test(rawText)) return `<span class="note-sub-number">${line}</span>`;
        return line;
    }).join('<br>');
}

function formatSummaryAndPracticeText(text) {
    const processed = text.replace(/>/g, '').replace(/</g, '&lt;');
    return processed.split('\n').map(line => {
        const isBullet = /^\s*\*/.test(line), isSubNum = /^\s*\d+(?:\.\d+)+/.test(line), isMainNum = /^\s*\d+\./.test(line);
        let part = (isBullet ? line.replace(/^\s*\*\s*/, '') : line).replace(/\*/g, '');
        part = part.replace(/(["“”])([^"“”]+)(["“”])/g, '<span style="color:#15803D; font-weight:600; font-style:italic;">$1$2$3</span>').replace(/(['‘’])([^'‘’]+)(['‘’])/g, '<span style="color:#2563EB; font-weight:600;">$1$2$3</span>');
        if (isBullet) part = '<span style="margin-left:8px; margin-right:6px; font-weight:bold;">•</span>' + part;
        return isMainNum ? `<span style="font-weight:700; font-size:1.08em;">${part}</span>` : isSubNum ? `<span style="font-weight:600; font-size:1.04em;">${part}</span>` : part;
    }).join('<br>');
}

function extractStickyAndBodyNote(ch, noteText) {
    const listLabel = getSidebarDisplayTitle(ch);
    if (!noteText) return { stickyHeadline: listLabel, bodyText: '' };

    // 51~60과, 81~90과, 111~120과 복습 과는 고정 제목과 본문 첫 줄 중복 유지
    if (isWorkbookReviewLesson(ch)) {
        return { stickyHeadline: listLabel, bodyText: noteText };
    }

    const romanToArabic = s => s.replace(/\b(?:I|II|III|IV|V|VI|VII|VIII|IX|X)\b/g, m => ({
        I: '1', II: '2', III: '3', IV: '4', V: '5', VI: '6', VII: '7', VIII: '8', IX: '9', X: '10'
    }[m] || m));

    const normalizeHeading = s => romanToArabic(
        String(s || '')
            .replace(/^#+\s*/, '')
            .replace(/\([^)]*\)/g, ' ')
            .replace(/[?,:.\-]/g, ' ')
            .replace(/과(?=\s|$)/g, ' ')
            .replace(/\s+/g, ' ')
            .trim()
    );

    const lines = noteText.split('\n');
    const firstRaw = (lines[0] || '').trim();
    const firstNorm = normalizeHeading(firstRaw);
    const listNorm = normalizeHeading(listLabel);
    const shortNorm = normalizeHeading(ch.shortTitle || '');
    const fullNorm = normalizeHeading(ch.title || '');
    const topicCoreNorm = normalizeHeading(listLabel.replace(/^(?:[1-9]|1[0-4])\.\s*/, ''));

    const matchesTitle =
        (firstNorm && (firstNorm === listNorm || firstNorm === shortNorm || firstNorm === fullNorm)) ||
        (firstRaw && (firstRaw === listLabel || firstRaw === (ch.shortTitle || '').trim() || firstRaw === (ch.title || '').trim()));

    const isDedupeSpecial = isWorkbookDedupePrefaceOrTopic(ch) && firstNorm && (
        firstNorm === listNorm ||
        firstNorm === topicCoreNorm ||
        listNorm.startsWith(firstNorm) ||
        firstNorm.startsWith(listNorm)
    );

    const isWorkbookHeading =
        (ch.section === '연습서 1부' || ch.section === '연습서 2부') &&
        (isDedupeSpecial || matchesTitle || /^#+\s*제\d+과/.test(firstRaw) || (firstNorm && listNorm && (listNorm.endsWith(firstNorm) || firstNorm.endsWith(listNorm))));

    if (isWorkbookHeading) {
        const rest = lines.slice(1);
        while (rest.length > 0 && rest[0].trim() === '') rest.shift();
        return { stickyHeadline: listLabel, bodyText: rest.join('\n') };
    }

    return { stickyHeadline: listLabel, bodyText: noteText };
}

function selectChapter(id, autoScrollTop = true) {
    const ch = allChapters.find(c => c.id === id);
    if (!ch) return;
    currentOpenedReadId = id;
    AppStorage.setItem("last_read_chapter_id", id);
    AppStorage.setItem("last_active_section", ch.section);

    const groups = sectionsMap[ch.section] || [];
    const matchedGroupIdx = groups.findIndex(g => g.items && g.items.some(i => i.id === id));
    if (matchedGroupIdx >= 0 && matchedGroupIdx !== activeGroupIdx) {
        activeGroupIdx = matchedGroupIdx;
        renderDarkCardBar();
    } else {
        centerActiveCardInBar('smooth');
    }

    document.getElementById('reader-check-btn').classList.toggle('checked', AppStorage.getItem(id + '_checked') === 'true');
    const cleanText = v => (!v || String(v).trim() === '' || String(v).trim() === 'null' || String(v).trim() === 'undefined') ? '' : String(v).trim();
    const noteText = cleanText(AppStorage.getItem(id + '_note')), sumText = cleanText(AppStorage.getItem(id + '_summary')), pracText = cleanText(AppStorage.getItem(id + '_practice'));
    const { stickyHeadline, bodyText } = extractStickyAndBodyNote(ch, noteText);
    const stickyEl = document.getElementById('reader-sticky-title');
    if (stickyHeadline) { stickyEl.textContent = stickyHeadline; stickyEl.classList.add('visible'); stickyEl.style.display = 'block'; }
    else { stickyEl.textContent = ''; stickyEl.classList.remove('visible'); stickyEl.style.display = 'none'; }
    document.getElementById('pane-note').innerHTML = bodyText ? formatNoteContent(bodyText) : '<div class="empty-placeholder">작성된 노트가 없습니다. <b>편집</b> 버튼을 눌러 본문을 입력하세요.</div>';
    document.getElementById('pane-summary').innerHTML = sumText ? formatSummaryAndPracticeText(sumText) : '<div class="empty-placeholder">작성된 제미나이 정리가 없습니다.</div>';
    document.getElementById('pane-practice').innerHTML = pracText ? formatSummaryAndPracticeText(pracText) : '<div class="empty-placeholder">작성된 나의 정리가 없습니다.</div>';
    document.querySelectorAll('.subtab-btn').forEach(b => b.classList.toggle('active', b.dataset.pane === 'pane-note'));
    document.querySelectorAll('.reader-content-pane').forEach(p => p.classList.toggle('active', p.id === 'pane-note'));
    renderRelatedSection(ch);
    if (playingChapterId !== id) loadAudio(id);
    if (autoScrollTop) document.getElementById('reader-body').scrollTop = 0;
    renderSidebarList();
    updateReturnWorkbookButton();
}

function renderRelatedSection(ch) {
    const relSec = document.getElementById('read-related-section'), relList = document.getElementById('related-list');
    relList.innerHTML = ''; returnAudioBtn.style.display = 'none';
    if (ch.section === '연습서 1부' || ch.section === '연습서 2부') {
        const relIds = [AppStorage.getItem(ch.id + '_rel1'), AppStorage.getItem(ch.id + '_rel2'), AppStorage.getItem(ch.id + '_rel3')].filter(Boolean);
        if (relIds.length > 0) {
            relSec.style.display = 'block';
            relIds.forEach(relId => {
                const target = allChapters.find(c => c.id === relId); if (!target) return;
                const div = document.createElement('div'); div.className = 'related-item';
                div.innerHTML = `<span class="related-title-text">${target.title}</span><button type="button" class="related-play-btn" aria-label="재생"><svg viewBox="0 0 24 24" fill="#FDE68A"><path d="M7.5 5.5v13l11-6.5-11-6.5z"/></svg></button>`;
                div.querySelector('.related-title-text').addEventListener('click', () => {
                    returnWorkbookId = ch.id;
                    switchSectionAndSelect(target.section, target.id);
                    showToast(`${target.shortTitle || target.title}으로 이동했습니다.`);
                });
                div.querySelector('button').addEventListener('click', () => { loadAudio(target.id); playCurrentAudio(); returnAudioBtn.style.display = 'inline-block'; });
                relList.appendChild(div);
            });
            return;
        }
    }
    relSec.style.display = 'none';
}

let currentRelatedChapter = null, relPlaylist = [], relPlaylistIdx = 0;
function loadRelatedAudio(target) {
    const player = document.getElementById('rel-audio-player'); player.pause();
    if (target && target.playlist && target.playlist.length > 0) { relPlaylist = target.playlist; relPlaylistIdx = 0; player.src = buildAudioSrc(relPlaylist[0]); player.load(); }
    else if (target && target.audioFile) { relPlaylist = [target.audioFile]; relPlaylistIdx = 0; player.src = buildAudioSrc(target.audioFile); player.load(); }
    else { relPlaylist = []; player.removeAttribute('src'); player.load(); }
    document.getElementById('rel-audio-current').textContent = '00:00'; document.getElementById('rel-audio-duration').textContent = '00:00';
    document.getElementById('rel-audio-bar').style.width = '0%'; document.getElementById('rel-audio-slider').value = 0;
    document.getElementById('rel-audio-status').textContent = '대기 중'; document.getElementById('rel-audio-play-btn').style.display = 'inline-flex'; document.getElementById('rel-audio-pause-btn').style.display = 'none';
}
function playRelatedAudio() {
    const player = document.getElementById('rel-audio-player'), fname = relPlaylist[relPlaylistIdx]; if (!fname) return;
    if (!player.getAttribute('src')) { player.src = buildAudioSrc(fname); player.load(); }
    const p = player.play(); if (p && p.catch) p.catch(err => showCustomAlert(`[${currentRelatedChapter ? currentRelatedChapter.title : '오디오'}]\n오디오 파일을 찾거나 재생할 수 없습니다.\n\n파일 이름: audio/${fname}\n오류: ${err && err.message ? err.message : '재생 차단/미존재'}`));
}
function openRelatedModal(target) {
    currentRelatedChapter = target;
    const cleanText = v => (!v || String(v).trim() === '' || String(v).trim() === 'null' || String(v).trim() === 'undefined') ? '' : String(v).trim();
    const modal = document.getElementById('related-modal-overlay');
    document.getElementById('related-modal-title').textContent = target.title;
    document.getElementById('rel-check-btn').classList.toggle('checked', AppStorage.getItem(target.id + '_checked') === 'true');
    const noteText = cleanText(AppStorage.getItem(target.id + '_note')), sumText = cleanText(AppStorage.getItem(target.id + '_summary')), pracText = cleanText(AppStorage.getItem(target.id + '_practice'));
    document.getElementById('rel-tab-note').innerHTML = noteText ? formatNoteContent(noteText) : '<div class="empty-placeholder">작성된 노트가 없습니다.</div>';
    document.getElementById('rel-tab-summary').innerHTML = sumText ? formatSummaryAndPracticeText(sumText) : '<div class="empty-placeholder">작성된 제미나이 정리가 없습니다.</div>';
    document.getElementById('rel-tab-practice').innerHTML = pracText ? formatSummaryAndPracticeText(pracText) : '<div class="empty-placeholder">작성된 나의 정리가 없습니다.</div>';
    loadRelatedAudio(target); resetModalTabs('related-modal-overlay'); modal.querySelector('.modal-body-scroll').scrollTop = 0; modal.style.display = 'flex';
}
function switchSectionAndSelect(sectionName, chapterId) { activeSection = sectionName; syncSectionActiveUI(); const groups = sectionsMap[sectionName] || []; const idx = groups.findIndex(g => g.items.some(i => i.id === chapterId)); activeGroupIdx = idx >= 0 ? idx : 0; renderDarkCardBar(); selectChapter(chapterId); }
async function toggleChapterCheck(id) { const isChecked = AppStorage.getItem(id + '_checked') === 'true'; if (isChecked) await AppStorage.removeItem(id + '_checked'); else await AppStorage.setItem(id + '_checked', 'true'); if (id === currentOpenedReadId) document.getElementById('reader-check-btn').classList.toggle('checked', !isChecked); renderSidebarList(); }
function formatTime(sec) { if (isNaN(sec) || sec < 0) return "00:00"; return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(Math.floor(sec % 60)).padStart(2, '0')}`; }

function loadAudio(id) {
    const ch = allChapters.find(c => c.id === id);
    playingChapterId = id;
    readAudioPlayer.pause();
    currentPlaylist = getChapterAudioFiles(ch);
    currentPlaylistIndex = 0;

    if (currentPlaylist.length > 0) {
        readAudioPlayer.src = buildAudioSrc(currentPlaylist[0]);
        readAudioPlayer.load();
    } else {
        readAudioPlayer.removeAttribute('src');
        readAudioPlayer.load();
    }

    currentTimeEl.textContent = "00:00"; durationEl.textContent = "00:00"; progressBarEl.style.width = "0%"; progressSliderEl.value = 0;
    playBtnEl.style.display = 'inline-flex'; pauseBtnEl.style.display = 'none';
    if (ch && 'mediaSession' in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: ch.shortTitle || ch.title, artist: '기적수업 오디오북', album: ch.section });

    if (currentPlaylist.length === 0) {
        setPlayerBarDisabled(true, '음성 없음');
        return;
    }

    const cached = chapterAudioStatusCache.get(id);
    if (cached === false) {
        setPlayerBarDisabled(true, '음성 없음');
    } else {
        setPlayerBarDisabled(false, '대기 중');
    }

    checkChapterAudioAvailability(ch).then(hasAudio => {
        if (playingChapterId !== id) return;
        setPlayerBarDisabled(!hasAudio, hasAudio ? '대기 중' : '음성 없음');
    });
}

function playCurrentAudio() {
    if (!currentChapterHasAudio) { showToast("연결된 오디오 파일이 없습니다."); return; }
    const fname = currentPlaylist[currentPlaylistIndex]; if (!fname) { showToast("연결된 오디오 파일이 없습니다."); return; }
    if (!readAudioPlayer.getAttribute('src')) { readAudioPlayer.src = buildAudioSrc(fname); readAudioPlayer.load(); }
    const p = readAudioPlayer.play(); if (p && p.catch) p.catch(err => showCustomAlert(`[${allChapters.find(c => c.id === playingChapterId)?.title || '오디오'}]\n오디오 파일을 찾거나 재생할 수 없습니다.\n\n파일 이름: audio/${fname}\n오류: ${err && err.message ? err.message : '재생 차단/미존재'}`));
}
function openMobileDrawer() { document.getElementById('sidebar-panel').classList.add('drawer-open'); document.getElementById('drawer-backdrop').classList.add('open'); centerActiveItemInSidebar('auto'); }
function closeMobileDrawer() { hideSidebarTooltip(true); document.getElementById('sidebar-panel').classList.remove('drawer-open'); document.getElementById('drawer-backdrop').classList.remove('open'); }
function initMobileSwipeDrawer() {
    const sidebar = document.getElementById('sidebar-panel'), workspace = document.querySelector('.main-workspace');
    let startX = 0, startY = 0, trackingOpen = false, trackingClose = false;
    workspace.addEventListener('touchstart', e => { if (window.innerWidth <= 768 && e.touches.length === 1 && !sidebar.classList.contains('drawer-open') && e.touches[0].clientX <= 28) { startX = e.touches[0].clientX; startY = e.touches[0].clientY; trackingOpen = true; } }, { passive: true });
    workspace.addEventListener('touchmove', e => { if (trackingOpen && e.touches.length === 1 && e.touches[0].clientX - startX > 55 && Math.abs(e.touches[0].clientY - startY) < 45) { trackingOpen = false; openMobileDrawer(); } }, { passive: true });
    workspace.addEventListener('touchend', () => { trackingOpen = false; }, { passive: true });
    sidebar.addEventListener('touchstart', e => { if (window.innerWidth <= 768 && e.touches.length === 1) { startX = e.touches[0].clientX; startY = e.touches[0].clientY; trackingClose = true; } }, { passive: true });
    sidebar.addEventListener('touchmove', e => { if (trackingClose && e.touches.length === 1 && e.touches[0].clientX - startX < -55 && Math.abs(e.touches[0].clientY - startY) < 45) { trackingClose = false; closeMobileDrawer(); } }, { passive: true });
    sidebar.addEventListener('touchend', () => { trackingClose = false; }, { passive: true });
}
function setupCustomDropdown(containerId, items, onSelect, defaultText = "선택하세요") {
    const container = document.getElementById(containerId), toggle = container.querySelector('.dropdown-toggle'), menu = container.querySelector('.dropdown-menu'), searchInput = container.querySelector('.dropdown-search'), optionsContainer = container.querySelector('.dropdown-options-container');
    let selectedValue = "";
    function renderOptions(filter = "") {
        optionsContainer.innerHTML = ""; const lower = filter.toLowerCase();
        items.forEach(item => { if (!filter || item.title.toLowerCase().includes(lower)) { const li = document.createElement('li'); li.className = 'dropdown-option' + (item.id === selectedValue ? ' selected' : ''); li.textContent = item.title; li.addEventListener('click', e => { e.stopPropagation(); selectedValue = item.id; toggle.textContent = item.title; menu.classList.remove('open'); onSelect(item.id); }); optionsContainer.appendChild(li); } });
    }
    toggle.addEventListener('click', e => { e.stopPropagation(); document.querySelectorAll('.dropdown-menu.open').forEach(m => { if (m !== menu) m.classList.remove('open'); }); menu.classList.toggle('open'); if (menu.classList.contains('open')) { searchInput.value = ""; renderOptions(""); searchInput.focus(); } });
    searchInput.addEventListener('input', e => renderOptions(e.target.value)); searchInput.addEventListener('click', e => e.stopPropagation());
    return { setValue: id => { selectedValue = id; toggle.textContent = items.find(i => i.id === id)?.title || defaultText; }, getValue: () => selectedValue };
}
function resetModalTabs(modalId) { const m = document.getElementById(modalId); m.querySelectorAll('.modal-tab-btn').forEach((b, i) => b.classList.toggle('active', i === 0)); m.querySelectorAll('.modal-tab-content').forEach((p, i) => p.classList.toggle('active', i === 0)); }
function showCustomAlert(msg) { document.getElementById('custom-alert-message').textContent = msg; document.getElementById('custom-alert-overlay').style.display = 'flex'; }
function showToast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 2200); }
async function handleBackup(isSummary) {
    const backupData = { global_gemini_prompt_general: AppStorage.getItem("global_gemini_prompt_general") || "", global_gemini_prompt_wb: AppStorage.getItem("global_gemini_prompt_wb") || "" };
    AppStorage.keys().forEach(k => { if (k.startsWith('audio_')) { const s = k.endsWith('_summary') || k.endsWith('_practice'); if ((isSummary && s) || (!isSummary && !s)) backupData[k] = AppStorage.getItem(k); } });
    const jsonData = JSON.stringify(backupData, null, 2), d = new Date(), fileName = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}_${isSummary ? '정리' : '본문'}.json`;
    const file = new File([jsonData], fileName, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file] }); showToast("공유가 완료되었습니다."); return; } catch (e) {} }
    const a = document.createElement('a'); a.href = "data:text/json;charset=utf-8," + encodeURIComponent(jsonData); a.download = fileName; document.body.appendChild(a); a.click(); a.remove(); showToast("백업 파일이 다운로드되었습니다.");
}
function handleRestore(event, isSummary) {
    const file = event.target.files[0]; if (!file) return; const reader = new FileReader();
    reader.onload = async function (e) {
        try {
            const data = JSON.parse(e.target.result);
            if (confirm(`기존 ${isSummary ? '정리/실천하기' : '본문/체크/연결 정보'}를 백업 파일로 덮어씌우시겠습니까?`)) {
                const removeKeys = AppStorage.keys().filter(k => k.startsWith('audio_') && ((isSummary && (k.endsWith('_summary') || k.endsWith('_practice'))) || (!isSummary && !k.endsWith('_summary') && !k.endsWith('_practice'))));
                for (const k of removeKeys) await AppStorage.removeItem(k);
                for (const [k, v] of Object.entries(data)) await AppStorage.setItem(k, v);
                showToast("복원되었습니다. 새로고침합니다."); setTimeout(() => location.reload(), 900);
            }
        } catch (err) { showCustomAlert("복원 오류: " + err.message); } finally { event.target.value = ""; }
    };
    reader.readAsText(file);
}

function initEvents() {
    ensureSidebarTooltip();
    initMobileSwipeDrawer();
    document.getElementById('custom-alert-ok-btn').addEventListener('click', () => { document.getElementById('custom-alert-overlay').style.display = 'none'; });
    document.querySelectorAll('.folder-tab-btn').forEach(btn => btn.addEventListener('click', () => { activeSection = btn.dataset.section; activeGroupIdx = 0; document.getElementById('sidebar-search-input').value = ''; syncSectionActiveUI(); renderDarkCardBar(); const g = sectionsMap[activeSection] || []; if (g.length > 0 && g[0].items.length > 0) selectChapter(g[0].items[0].id); else renderSidebarList(); }));
    document.querySelectorAll('.subtab-btn').forEach(btn => btn.addEventListener('click', () => { const p = btn.dataset.pane; document.querySelectorAll('.subtab-btn').forEach(b => b.classList.toggle('active', b === btn)); document.querySelectorAll('.reader-content-pane').forEach(el => el.classList.toggle('active', el.id === p)); const s = document.getElementById('reader-sticky-title'); if (s) s.style.display = (p === 'pane-note' && s.textContent.trim()) ? 'block' : 'none'; const rs = document.getElementById('read-related-section'), rl = document.getElementById('related-list'); if (rs) rs.style.display = (p === 'pane-note' && rl && rl.children.length > 0) ? 'block' : 'none'; }));
    document.getElementById('sidebar-search-input').addEventListener('input', renderSidebarList);
    document.getElementById('sidebar-list').addEventListener('scroll', () => hideSidebarTooltip(true), { passive: true });
    document.getElementById('reader-check-btn').addEventListener('click', () => { if (currentOpenedReadId) toggleChapterCheck(currentOpenedReadId); });
    document.getElementById('drawer-close-btn').addEventListener('click', closeMobileDrawer);
    document.getElementById('drawer-backdrop').addEventListener('click', closeMobileDrawer);
    document.getElementById('edge-prev-btn').addEventListener('click', () => { const i = allChapters.findIndex(c => c.id === currentOpenedReadId); if (i > 0) switchSectionAndSelect(allChapters[i - 1].section, allChapters[i - 1].id); else showToast("첫 번째 항목입니다."); });
    document.getElementById('edge-next-btn').addEventListener('click', () => { const i = allChapters.findIndex(c => c.id === currentOpenedReadId); if (i >= 0 && i < allChapters.length - 1) switchSectionAndSelect(allChapters[i + 1].section, allChapters[i + 1].id); else showToast("마지막 항목입니다."); });

    const returnWbBtn = document.getElementById('reader-return-wb-btn');
    if (returnWbBtn) {
        returnWbBtn.addEventListener('click', () => {
            if (!returnWorkbookId) return;
            const targetId = returnWorkbookId;
            const targetCh = allChapters.find(c => c.id === targetId);
            returnWorkbookId = null;
            if (targetCh) {
                switchSectionAndSelect(targetCh.section, targetCh.id);
                showToast(`${targetCh.shortTitle || targetCh.title}로 돌아왔습니다.`);
            }
        });
    }

    playBtnEl.addEventListener('click', playCurrentAudio);
    pauseBtnEl.addEventListener('click', () => readAudioPlayer.pause());
    stopBtnEl.addEventListener('click', () => { readAudioPlayer.pause(); readAudioPlayer.currentTime = 0; playBtnEl.style.display = 'inline-flex'; pauseBtnEl.style.display = 'none'; playerStatusText.textContent = "정지됨"; });
    backwardBtnEl.addEventListener('click', () => { if (currentChapterHasAudio) readAudioPlayer.currentTime = Math.max(0, readAudioPlayer.currentTime - 10); });
    forwardBtnEl.addEventListener('click', () => { if (currentChapterHasAudio && !isNaN(readAudioPlayer.duration)) readAudioPlayer.currentTime = Math.min(readAudioPlayer.duration, readAudioPlayer.currentTime + 10); });
    prevTrackBtnEl.addEventListener('click', () => { if (!currentChapterHasAudio) return; if (currentPlaylist.length > 1 && currentPlaylistIndex > 0) { currentPlaylistIndex--; readAudioPlayer.src = buildAudioSrc(currentPlaylist[currentPlaylistIndex]); readAudioPlayer.load(); playCurrentAudio(); } else readAudioPlayer.currentTime = 0; });
    nextTrackBtnEl.addEventListener('click', () => { if (!currentChapterHasAudio) return; if (currentPlaylist.length > 1 && currentPlaylistIndex < currentPlaylist.length - 1) { currentPlaylistIndex++; readAudioPlayer.src = buildAudioSrc(currentPlaylist[currentPlaylistIndex]); readAudioPlayer.load(); playCurrentAudio(); } else showToast("마지막 음성입니다."); });
    readAudioPlayer.addEventListener('loadedmetadata', () => {
        if (!isNaN(readAudioPlayer.duration) && readAudioPlayer.duration > 0) durationEl.textContent = formatTime(readAudioPlayer.duration);
        const fname = currentPlaylist[currentPlaylistIndex];
        if (fname) {
            audioFileStatusCache.set(fname, true);
            chapterAudioStatusCache.set(playingChapterId, true);
            setPlayerBarDisabled(false, '대기 중');
            renderSidebarList();
        }
    });
    readAudioPlayer.addEventListener('canplay', () => {
        if (playingChapterId) {
            setPlayerBarDisabled(false, '대기 중');
        }
    });
    readAudioPlayer.addEventListener('play', () => { playBtnEl.style.display = 'none'; pauseBtnEl.style.display = 'inline-flex'; playerStatusText.textContent = "오디오북 재생 중"; });
    readAudioPlayer.addEventListener('pause', () => { playBtnEl.style.display = 'inline-flex'; pauseBtnEl.style.display = 'none'; if (readAudioPlayer.currentTime > 0 && currentChapterHasAudio) playerStatusText.textContent = "일시정지"; });
    readAudioPlayer.addEventListener('error', () => {
        playBtnEl.style.display = 'inline-flex';
        pauseBtnEl.style.display = 'none';
        const fname = currentPlaylist[currentPlaylistIndex];
        if (fname) {
            audioFileStatusCache.set(fname, false);
            chapterAudioStatusCache.delete(playingChapterId);
            const ch = allChapters.find(c => c.id === playingChapterId);
            checkChapterAudioAvailability(ch).then(hasAudio => {
                if (playingChapterId === ch?.id) setPlayerBarDisabled(!hasAudio, hasAudio ? '파일 오류' : '음성 없음');
                renderSidebarList();
            });
        } else {
            setPlayerBarDisabled(true, '음성 없음');
        }
    });
    readAudioPlayer.addEventListener('timeupdate', () => { if (!isNaN(readAudioPlayer.duration) && readAudioPlayer.duration > 0) { const pct = (readAudioPlayer.currentTime / readAudioPlayer.duration) * 100; progressBarEl.style.width = `${pct}%`; progressSliderEl.value = pct; currentTimeEl.textContent = formatTime(readAudioPlayer.currentTime); durationEl.textContent = formatTime(readAudioPlayer.duration); } });
    readAudioPlayer.addEventListener('ended', () => { if (currentPlaylistIndex < currentPlaylist.length - 1) { currentPlaylistIndex++; readAudioPlayer.src = buildAudioSrc(currentPlaylist[currentPlaylistIndex]); readAudioPlayer.load(); playCurrentAudio(); } else { playBtnEl.style.display = 'inline-flex'; pauseBtnEl.style.display = 'none'; playerStatusText.textContent = "재생 완료"; } });
    progressSliderEl.addEventListener('input', e => { if (currentChapterHasAudio && !isNaN(readAudioPlayer.duration)) readAudioPlayer.currentTime = (e.target.value / 100) * readAudioPlayer.duration; });
    returnAudioBtn.addEventListener('click', () => { if (currentOpenedReadId) { loadAudio(currentOpenedReadId); playCurrentAudio(); returnAudioBtn.style.display = 'none'; } });

    const mobileSettingsBtn = document.getElementById('header-settings-btn');
    const desktopSettingsBtn = document.getElementById('desktop-settings-btn');
    const editBar = document.getElementById('bottom-edit-bar');
    const toggleEditBar = e => { e.stopPropagation(); editBar.classList.toggle('hidden'); };
    if (mobileSettingsBtn) mobileSettingsBtn.addEventListener('click', toggleEditBar);
    if (desktopSettingsBtn) desktopSettingsBtn.addEventListener('click', toggleEditBar);
    document.getElementById('close-bar-btn').addEventListener('click', () => editBar.classList.add('hidden'));

    document.querySelectorAll('.modal-tab-btn').forEach(btn => btn.addEventListener('click', e => { const m = e.currentTarget.closest('.modal'); m.querySelectorAll('.modal-tab-btn').forEach(b => b.classList.toggle('active', b === e.currentTarget)); m.querySelectorAll('.modal-tab-content').forEach(c => c.classList.toggle('active', c.id === e.currentTarget.dataset.target)); }));

    let generalSelectedId = generalChapters[0]?.id || "";
    const generalDD = setupCustomDropdown('custom-dropdown-general', generalChapters, id => { generalSelectedId = id; loadGeneralEdit(); });
    function loadGeneralEdit() { document.getElementById('edit-note-textarea').value = AppStorage.getItem(generalSelectedId + '_note') || ''; document.getElementById('edit-summary-textarea').value = AppStorage.getItem(generalSelectedId + '_summary') || ''; document.getElementById('edit-practice-textarea').value = AppStorage.getItem(generalSelectedId + '_practice') || ''; }
    let wbSelectedId = workbookChapters[0]?.id || "";
    const wbDD = setupCustomDropdown('custom-dropdown-wb', workbookChapters, id => { wbSelectedId = id; loadWbEdit(); });
    const relOpts = [{ id: "", title: "- 관련 교과서 선택 안함 -" }, ...textbookChapters];
    const rel1DD = setupCustomDropdown('custom-dropdown-rel1', relOpts, () => {}, "- 관련 교과서 선택 안함 -");
    const rel2DD = setupCustomDropdown('custom-dropdown-rel2', relOpts, () => {}, "- 관련 교과서 선택 안함 -");
    const rel3DD = setupCustomDropdown('custom-dropdown-rel3', relOpts, () => {}, "- 관련 교과서 선택 안함 -");
    function loadWbEdit() { document.getElementById('wb-note-textarea').value = AppStorage.getItem(wbSelectedId + '_note') || ''; document.getElementById('wb-summary-textarea').value = AppStorage.getItem(wbSelectedId + '_summary') || ''; document.getElementById('wb-practice-textarea').value = AppStorage.getItem(wbSelectedId + '_practice') || ''; rel1DD.setValue(AppStorage.getItem(wbSelectedId + '_rel1') || ''); rel2DD.setValue(AppStorage.getItem(wbSelectedId + '_rel2') || ''); rel3DD.setValue(AppStorage.getItem(wbSelectedId + '_rel3') || ''); }

    document.getElementById('reader-inline-edit-btn').addEventListener('click', () => { const ch = allChapters.find(c => c.id === currentOpenedReadId); if (!ch) return; if (ch.section === '연습서 1부' || ch.section === '연습서 2부') { wbSelectedId = ch.id; wbDD.setValue(wbSelectedId); loadWbEdit(); resetModalTabs('wb-edit-modal-overlay'); document.getElementById('wb-edit-modal-overlay').style.display = 'flex'; } else { generalSelectedId = ch.id; generalDD.setValue(generalSelectedId); loadGeneralEdit(); document.getElementById('edit-dropdown-container').style.display = 'none'; document.getElementById('edit-modal-header-title').textContent = `${ch.shortTitle || ch.title} 편집`; resetModalTabs('edit-modal-overlay'); document.getElementById('edit-modal-overlay').style.display = 'flex'; } });
    document.getElementById('open-general-edit-btn').addEventListener('click', () => { generalDD.setValue(generalSelectedId); loadGeneralEdit(); document.getElementById('edit-dropdown-container').style.display = 'block'; document.getElementById('edit-modal-header-title').textContent = '일반 노트 편집'; resetModalTabs('edit-modal-overlay'); document.getElementById('edit-modal-overlay').style.display = 'flex'; });
    document.getElementById('open-wb-edit-btn').addEventListener('click', () => { wbDD.setValue(wbSelectedId); loadWbEdit(); resetModalTabs('wb-edit-modal-overlay'); document.getElementById('wb-edit-modal-overlay').style.display = 'flex'; });

    document.getElementById('close-edit-modal').addEventListener('click', () => { document.getElementById('edit-modal-overlay').style.display = 'none'; });
    document.getElementById('close-wb-edit-modal').addEventListener('click', () => { document.getElementById('wb-edit-modal-overlay').style.display = 'none'; });
    document.getElementById('close-gemini-modal').addEventListener('click', () => { document.getElementById('gemini-modal-overlay').style.display = 'none'; });
    const closeRelatedModal = () => { document.getElementById('rel-audio-player').pause(); document.getElementById('related-modal-overlay').style.display = 'none'; };
    document.getElementById('close-related-modal').addEventListener('click', closeRelatedModal);
    document.getElementById('related-modal-close-btn').addEventListener('click', closeRelatedModal);
    document.getElementById('related-modal-overlay').addEventListener('click', e => { if (e.target === e.currentTarget) closeRelatedModal(); });

    const relPlayer = document.getElementById('rel-audio-player'), relPlayBtn = document.getElementById('rel-audio-play-btn'), relPauseBtn = document.getElementById('rel-audio-pause-btn'), relSlider = document.getElementById('rel-audio-slider');
    relPlayBtn.addEventListener('click', playRelatedAudio); relPauseBtn.addEventListener('click', () => relPlayer.pause());
    document.getElementById('rel-audio-stop-btn').addEventListener('click', () => { relPlayer.pause(); relPlayer.currentTime = 0; relPlayBtn.style.display = 'inline-flex'; relPauseBtn.style.display = 'none'; document.getElementById('rel-audio-status').textContent = '정지됨'; });
    document.getElementById('rel-audio-back-btn').addEventListener('click', () => { relPlayer.currentTime = Math.max(0, relPlayer.currentTime - 10); });
    document.getElementById('rel-audio-fwd-btn').addEventListener('click', () => { if (!isNaN(relPlayer.duration)) relPlayer.currentTime = Math.min(relPlayer.duration, relPlayer.currentTime + 10); });
    document.getElementById('rel-audio-prev-btn').addEventListener('click', () => { if (relPlaylist.length > 1 && relPlaylistIdx > 0) { relPlaylistIdx--; relPlayer.src = buildAudioSrc(relPlaylist[relPlaylistIdx]); relPlayer.load(); playRelatedAudio(); } else relPlayer.currentTime = 0; });
    document.getElementById('rel-audio-next-btn').addEventListener('click', () => { if (relPlaylist.length > 1 && relPlaylistIdx < relPlaylist.length - 1) { relPlaylistIdx++; relPlayer.src = buildAudioSrc(relPlaylist[relPlaylistIdx]); relPlayer.load(); playRelatedAudio(); } else showToast('마지막 음성입니다.'); });
    relPlayer.addEventListener('play', () => { relPlayBtn.style.display = 'none'; relPauseBtn.style.display = 'inline-flex'; document.getElementById('rel-audio-status').textContent = '재생 중'; });
    relPlayer.addEventListener('pause', () => { relPlayBtn.style.display = 'inline-flex'; relPauseBtn.style.display = 'none'; if (relPlayer.currentTime > 0) document.getElementById('rel-audio-status').textContent = '일시정지'; });
    relPlayer.addEventListener('timeupdate', () => { if (!isNaN(relPlayer.duration) && relPlayer.duration > 0) { const pct = (relPlayer.currentTime / relPlayer.duration) * 100; document.getElementById('rel-audio-bar').style.width = `${pct}%`; relSlider.value = pct; document.getElementById('rel-audio-current').textContent = formatTime(relPlayer.currentTime); document.getElementById('rel-audio-duration').textContent = formatTime(relPlayer.duration); } });
    relPlayer.addEventListener('ended', () => { if (relPlaylistIdx < relPlaylist.length - 1) { relPlaylistIdx++; relPlayer.src = buildAudioSrc(relPlaylist[relPlaylistIdx]); relPlayer.load(); playRelatedAudio(); } else { relPlayBtn.style.display = 'inline-flex'; relPauseBtn.style.display = 'none'; document.getElementById('rel-audio-status').textContent = '재생 완료'; } });
    relSlider.addEventListener('input', e => { if (!isNaN(relPlayer.duration)) relPlayer.currentTime = (e.target.value / 100) * relPlayer.duration; });
    document.getElementById('rel-check-btn').addEventListener('click', async () => { if (!currentRelatedChapter) return; await toggleChapterCheck(currentRelatedChapter.id); document.getElementById('rel-check-btn').classList.toggle('checked', AppStorage.getItem(currentRelatedChapter.id + '_checked') === 'true'); });
    document.getElementById('rel-edit-btn').addEventListener('click', () => { if (!currentRelatedChapter) return; generalSelectedId = currentRelatedChapter.id; generalDD.setValue(generalSelectedId); loadGeneralEdit(); document.getElementById('edit-dropdown-container').style.display = 'none'; document.getElementById('edit-modal-header-title').textContent = `${currentRelatedChapter.shortTitle || currentRelatedChapter.title} 편집`; resetModalTabs('edit-modal-overlay'); document.getElementById('edit-modal-overlay').style.display = 'flex'; });

    document.getElementById('save-btn').addEventListener('click', async () => { if (!generalSelectedId) return; await AppStorage.setItem(generalSelectedId + '_note', document.getElementById('edit-note-textarea').value); await AppStorage.setItem(generalSelectedId + '_summary', document.getElementById('edit-summary-textarea').value); await AppStorage.setItem(generalSelectedId + '_practice', document.getElementById('edit-practice-textarea').value); document.getElementById('edit-modal-overlay').style.display = 'none'; renderSidebarList(); if (currentOpenedReadId === generalSelectedId) selectChapter(currentOpenedReadId, false); if (currentRelatedChapter && currentRelatedChapter.id === generalSelectedId && document.getElementById('related-modal-overlay').style.display === 'flex') openRelatedModal(currentRelatedChapter); showToast("저장되었습니다."); });
    document.getElementById('save-wb-btn').addEventListener('click', async () => { if (!wbSelectedId) return; await AppStorage.setItem(wbSelectedId + '_note', document.getElementById('wb-note-textarea').value); await AppStorage.setItem(wbSelectedId + '_summary', document.getElementById('wb-summary-textarea').value); await AppStorage.setItem(wbSelectedId + '_practice', document.getElementById('wb-practice-textarea').value); await AppStorage.setItem(wbSelectedId + '_rel1', rel1DD.getValue()); await AppStorage.setItem(wbSelectedId + '_rel2', rel2DD.getValue()); await AppStorage.setItem(wbSelectedId + '_rel3', rel3DD.getValue()); document.getElementById('wb-edit-modal-overlay').style.display = 'none'; renderSidebarList(); if (currentOpenedReadId === wbSelectedId) selectChapter(currentOpenedReadId, false); showToast("저장되었습니다."); });
    document.getElementById('gemini-general-btn').addEventListener('click', () => { activeGeminiType = 'general'; document.getElementById('gemini-modal-title').textContent = '교과서 제미나이 질문 작성'; document.getElementById('gemini-prompt-textarea').value = AppStorage.getItem('global_gemini_prompt_general') || ''; document.getElementById('gemini-modal-overlay').style.display = 'flex'; });
    document.getElementById('gemini-btn').addEventListener('click', () => { activeGeminiType = 'wb'; document.getElementById('gemini-modal-title').textContent = '연습서 제미나이 질문 작성'; document.getElementById('gemini-prompt-textarea').value = AppStorage.getItem('global_gemini_prompt_wb') || ''; document.getElementById('gemini-modal-overlay').style.display = 'flex'; });
    document.getElementById('save-gemini-btn').addEventListener('click', async () => { const key = activeGeminiType === 'general' ? 'global_gemini_prompt_general' : 'global_gemini_prompt_wb'; await AppStorage.setItem(key, document.getElementById('gemini-prompt-textarea').value); document.getElementById('gemini-modal-overlay').style.display = 'none'; showToast("제미나이 질문이 저장되었습니다."); });
    document.getElementById('copy-general-btn').addEventListener('click', () => { navigator.clipboard.writeText(`[본문 내용]\n${document.getElementById('edit-note-textarea').value}\n\n[제미나이 질문]\n${AppStorage.getItem('global_gemini_prompt_general') || ''}`).then(() => showToast("복사되었습니다.")); });
    document.getElementById('copy-btn').addEventListener('click', () => { navigator.clipboard.writeText(`[본문 내용]\n${document.getElementById('wb-note-textarea').value}\n\n[제미나이 질문]\n${AppStorage.getItem('global_gemini_prompt_wb') || ''}`).then(() => showToast("복사되었습니다.")); });
    document.getElementById('reset-general-btn').addEventListener('click', async () => { if (confirm("교과서 및 부록의 완료 체크를 초기화하시겠습니까?")) { for (const ch of generalChapters) await AppStorage.removeItem(ch.id + '_checked'); renderSidebarList(); if (currentOpenedReadId) selectChapter(currentOpenedReadId, false); showToast("초기화되었습니다."); } });
    document.getElementById('reset-wb-btn').addEventListener('click', async () => { if (confirm("연습서의 완료 체크를 초기화하시겠습니까?")) { for (const ch of workbookChapters) await AppStorage.removeItem(ch.id + '_checked'); renderSidebarList(); if (currentOpenedReadId) selectChapter(currentOpenedReadId, false); showToast("초기화되었습니다."); } });
    document.getElementById('backup-note-btn').addEventListener('click', () => handleBackup(false));
    document.getElementById('backup-summary-btn').addEventListener('click', () => handleBackup(true));
    document.getElementById('restore-note-input').addEventListener('change', e => handleRestore(e, false));
    document.getElementById('restore-summary-input').addEventListener('change', e => handleRestore(e, true));
    window.addEventListener('resize', () => { hideSidebarTooltip(true); centerActiveCardInBar('auto'); centerActiveItemInSidebar('auto'); });
    window.addEventListener('blur', () => hideSidebarTooltip(true));
    window.addEventListener('click', e => {
        document.querySelectorAll('.dropdown-menu.open').forEach(m => m.classList.remove('open'));
        if (sidebarTooltipEl && !sidebarTooltipEl.contains(e.target) && !e.target.closest('.item-num-badge')) {
            hideSidebarTooltip(true);
        }
        const clickedMobileBtn = mobileSettingsBtn && mobileSettingsBtn.contains(e.target);
        const clickedDesktopBtn = desktopSettingsBtn && desktopSettingsBtn.contains(e.target);
        if (!editBar.classList.contains('hidden') && !editBar.contains(e.target) && !clickedMobileBtn && !clickedDesktopBtn) {
            editBar.classList.add('hidden');
        }
    });
}

async function bootstrapApp() {
    try {
        await AppStorage.init();
        buildDataModel();
        initEvents();
        const savedId = AppStorage.getItem("last_read_chapter_id");
        const savedCh = savedId ? allChapters.find(c => c.id === savedId) : null;
        if (savedCh) switchSectionAndSelect(savedCh.section, savedCh.id);
        else {
            syncSectionActiveUI();
            renderDarkCardBar();
            if (allChapters.length > 0) selectChapter(allChapters[0].id);
        }
    } catch (err) {
        console.error('앱 초기화 오류:', err);
        showCustomAlert('초기화 중 오류가 발생했습니다:\n' + (err && err.message ? err.message : err));
    } finally {
        const loadingEl = document.getElementById('app-loading');
        if (loadingEl) loadingEl.style.display = 'none';
        centerActiveCardInBar('auto');
        centerActiveItemInSidebar('auto');
    }
}

bootstrapApp();