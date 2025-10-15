document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('audio');
    const layers = document.querySelectorAll('.layer');
    const characters = document.querySelectorAll('.bg1');
    const bg3 = document.querySelector('.bg3');
    const bg4 = document.querySelector('.bg4');
    const lyricsContainer = document.getElementById('lyrics');
    const lyricVisual = document.getElementById('lyric-visual');
    const scrollspeed = 0.5;
    const MUSIC_START_TIME = 0; // seconds into the audio where the lyrics begin

    let isAudioPlaying = false;
    let currentLyricIndex = 0;
    let typingTimeout;

    let currentLyricGif = '';
    let pendingLyricGif = '';
    let isLyricVisualTransitioning = false;

    const lyricEffectClasses = [
        'lyric-effect-embers',
        'lyric-effect-moonlit',
        'lyric-effect-rosewater',
        'lyric-effect-stardust',
        'lyric-effect-crimson',
        'lyric-effect-amethyst'
    ];

    const GIF_BASE_PATH = '/gifs';

    const gifAssets = {
        vacuumCleaner: `${GIF_BASE_PATH}/vacuum-cleaner.gif`,
        breathingDust: `${GIF_BASE_PATH}/breathing-dust.gif`,
        fordCortina: `${GIF_BASE_PATH}/ford-cortina.gif`,
        neverRust: `${GIF_BASE_PATH}/never-rust.gif`,
        coffeeHot: `${GIF_BASE_PATH}/coffee-hot.gif`,
        coffeePot: `${GIF_BASE_PATH}/coffee-pot.gif`,
        callTheShots: `${GIF_BASE_PATH}/call-the-shots.gif`,
        beYours: `${GIF_BASE_PATH}/be-yours.gif`,
        secretsHeart: `${GIF_BASE_PATH}/secrets-heart.gif`,
        hideThought: `${GIF_BASE_PATH}/hide-thought.gif`,
        maybeYours: `${GIF_BASE_PATH}/maybe-yours.gif`,
        chorusHeart: `${GIF_BASE_PATH}/chorus-heart.gif`,
        wannaBeYours: `${GIF_BASE_PATH}/wanna-be-yours.gif`,
        leccyMeter: `${GIF_BASE_PATH}/leccy-meter.gif`,
        neverRunOut: `${GIF_BASE_PATH}/never-run-out.gif`,
        portableHeater: `${GIF_BASE_PATH}/portable-heater.gif`,
        coldWithout: `${GIF_BASE_PATH}/cold-without.gif`,
        settingLotion: `${GIF_BASE_PATH}/setting-lotion.gif`,
        hairDevotion: `${GIF_BASE_PATH}/hair-devotion.gif`,
        pacificOcean: `${GIF_BASE_PATH}/pacific-ocean.gif`,
        nowYours: `${GIF_BASE_PATH}/now-yours.gif`,
        lettersHeart: `${GIF_BASE_PATH}/letters-heart.gif`,
        loopLove: `${GIF_BASE_PATH}/loop-love.gif`,
        aalagaan: `${GIF_BASE_PATH}/aalagaan.gif`,
        papahalagahan: `${GIF_BASE_PATH}/papahalagahan.gif`,
        proprotektahan: `${GIF_BASE_PATH}/proprotektahan.gif`,
        mamahalin: `${GIF_BASE_PATH}/mamahalin.gif`,
        rightfulPerson: `${GIF_BASE_PATH}/rightful-person.gif`,
        offerConfession: `${GIF_BASE_PATH}/offer-confession.gif`,
        firstLast: `${GIF_BASE_PATH}/first-last.gif`
    };

    // Lyrics array: each object has a time (in seconds), the lyric text, and an optional typingSpeed (ms per character)
    const lyrics = [
        { time: 0, text: 'Demonyo', typingSpeed: 35, icon: '🧹', gif: gifAssets.vacuumCleaner },
        { time: 25, text: 'Alam mo ba na hindi kita magugustuhan', typingSpeed: 35, icon: '🧹', gif: gifAssets.vacuumCleaner },
        { time: 31, text: 'Kung pangit ang ugali mo?', typingSpeed: 35, icon: '🧹', gif: gifAssets.vacuumCleaner },
        { time: 35, text: 'Kaya sinta, sana ay huwag ka nang magtaka', typingSpeed: 35, icon: '🧹', gif: gifAssets.vacuumCleaner },
        { time: 42, text: 'Kung ba`t napaibig sa`yo', typingSpeed: 35, icon: '🧹', gif: gifAssets.vacuumCleaner },
        { time: 47, text: 'ikaw ay anghel na napadpad', typingSpeed: 40, icon: '💨', gif: gifAssets.breathingDust },
        { time: 54, text: 'sa impiyerno', typingSpeed: 35, icon: '🚗', gif: gifAssets.fordCortina },
        { time: 59, text: 'Ako', typingSpeed: 1, icon: '⚙️', gif: gifAssets.neverRust },
        { time: 60, text: 'ang', typingSpeed: 0, icon: '☕', gif: gifAssets.coffeeHot },
        { time: 61, text: 'demonyong', typingSpeed: 1, icon: '🫖', gif: gifAssets.coffeePot },
        { time: 63, text: 'gagabay sa iyo', typingSpeed: 35, icon: '🎯', gif: gifAssets.callTheShots },
        { time: 68, text: 'pabalik sa langit', typingSpeed: 40, icon: '💘', gif: gifAssets.beYours },
        { time: 74, text: 'Habang tayo ay paakyat', typingSpeed: 35, icon: '🔐', gif: gifAssets.secretsHeart },
        { time: 79, text: 'Ako`y napaibig ', typingSpeed: 35, icon: '🫣', gif: gifAssets.hideThought },
        { time: 89, text: 'sa `yo', typingSpeed: 35, icon: '💭', gif: gifAssets.maybeYours },
        { time: 111, text: 'Pa`no na `pag bigla kang nawala sa aking piling', typingSpeed: 35, icon: '💞', gif: gifAssets.chorusHeart },
        { time: 122, text: 'Kung ikaw ang nagbibigay ng kulay sa aking puso', typingSpeed: 45, icon: '💓', gif: gifAssets.wannaBeYours },
        { time: 131, text: 'at damdamin?', typingSpeed: 45, icon: '💗', gif: gifAssets.wannaBeYours },
        { time: 134, text: 'Ikaw ay prinsesang napadpad sa malayo', typingSpeed: 45, icon: '💖', gif: gifAssets.wannaBeYours },
        { time: 145, text: 'Ako ang aliping gagabay sa iyo', typingSpeed: 35, icon: '🔋', gif: gifAssets.leccyMeter },
        { time: 154, text: "pabalik sa palasyo", typingSpeed: 35, icon: '⚡', gif: gifAssets.neverRunOut },
        { time: 161, text: 'Habang tayo`y naglalakbay', typingSpeed: 35, icon: '🔥', gif: gifAssets.portableHeater },
        { time: 166, text: "Ako'y nahulog", typingSpeed: 35, icon: '❄️', gif: gifAssets.coldWithout },
        { time: 175, text: 'Sa `yo', typingSpeed: 33, icon: '💄', gif: gifAssets.settingLotion },
        { time: 201, text: 'Ikaw', typingSpeed: 30, icon: '💇‍♀️', gif: gifAssets.hairDevotion },
        { time: 202.6, text: 'ay anghel', typingSpeed: 33, icon: '🌊', gif: gifAssets.pacificOcean },
        { time: 205, text: 'na napadpad', typingSpeed: 35, icon: '🌙', gif: gifAssets.nowYours },
        { time: 208, text: 'sa impiyerno', typingSpeed: 35, icon: '🤫', gif: gifAssets.secretsHeart },
        { time: 212, text: 'Ako', typingSpeed: 35, icon: '🕳️', gif: gifAssets.hideThought },
        { time: 214, text: 'ang demonyong', typingSpeed: 35, icon: '💌', gif: gifAssets.maybeYours },
        { time: 216, text: 'gagabay', typingSpeed: 35, icon: '💝', gif: gifAssets.chorusHeart },
        { time: 219, text: 'sa iyo', typingSpeed: 65, icon: '💟', gif: gifAssets.wannaBeYours },
        { time: 221, text: 'pabalik sa langit', typingSpeed: 65, icon: '💕', gif: gifAssets.wannaBeYours },
        { time: 228, text: 'Habang tayo ay paakyat', typingSpeed: 65, icon: '❤️‍🔥', gif: gifAssets.wannaBeYours },
        { time: 233, text: 'Ako`y', typingSpeed: 65, icon: '💘', gif: gifAssets.wannaBeYours },
        { time: 234, text: 'nahulog', typingSpeed: 65, icon: '💞', gif: gifAssets.wannaBeYours },
        { time: 242.3, text: 'sa`yo', typingSpeed: 65, icon: '💖', gif: gifAssets.wannaBeYours },
        { time: 243, text: '`sa`yo', typingSpeed: 65, icon: '💓', gif: gifAssets.wannaBeYours },
        { time: 244, text: '`sa`yo', typingSpeed: 60, icon: '🔁', gif: gifAssets.loopLove },
        { time: 245, text: 'sa`yo', typingSpeed: 33, icon: '💝', gif: gifAssets.aalagaan },
        { time: 246, text: 'sa`yo', typingSpeed: 33, icon: '🫂', gif: gifAssets.papahalagahan },
        { time: 247, text: 'sa`yo', typingSpeed: 33, icon: '🛡️', gif: gifAssets.proprotektahan },
        { time: 248, text: 'sa`yo', typingSpeed: 33, icon: '🔄', gif: gifAssets.firstLast },
        

    ];
    const gifPreloadCache = new Map();

    function preloadGif(src) {
        if (!src || gifPreloadCache.has(src)) return;
        const image = new Image();
        image.src = src;
        gifPreloadCache.set(src, image);
    }

    function handleLyricVisualTransitionEnd() {
        if (!lyricVisual) return;
        const onTransitionEnd = (event) => {
            if (event.target !== lyricVisual || event.propertyName !== 'opacity') {
                return;
            }

            lyricVisual.removeEventListener('transitionend', onTransitionEnd);

            if (pendingLyricGif) {
                lyricVisual.style.backgroundImage = `url('${pendingLyricGif}')`;
                currentLyricGif = pendingLyricGif;
                pendingLyricGif = '';

                requestAnimationFrame(() => {
                    if (lyricVisual) {
                        lyricVisual.classList.add('visible');
                    }
                });
            } else {
                lyricVisual.style.backgroundImage = '';
                currentLyricGif = '';
            }

            requestAnimationFrame(() => {
                isLyricVisualTransitioning = false;
            });
        };

        lyricVisual.addEventListener('transitionend', onTransitionEnd);
        requestAnimationFrame(() => {
            if (lyricVisual) {
                lyricVisual.classList.remove('visible');
            }
        });
    }

    function updateLyricVisual(lyricData) {
        if (!lyricVisual) return;
        const gifSrc = (lyricData && lyricData.gif) || '';

        if (!gifSrc && !currentLyricGif) {
            return;
        }

        if (gifSrc && gifSrc === currentLyricGif) {
            return;
        }

        if (gifSrc) {
            preloadGif(gifSrc);
            pendingLyricGif = gifSrc;
            if (!currentLyricGif) {
                lyricVisual.style.backgroundImage = `url('${gifSrc}')`;
                currentLyricGif = gifSrc;
                pendingLyricGif = '';
                requestAnimationFrame(() => {
                    if (lyricVisual) {
                        lyricVisual.classList.add('visible');
                    }
                });
                return;
            }
        } else {
            pendingLyricGif = '';
        }

        if (!isLyricVisualTransitioning) {
            isLyricVisualTransitioning = true;
            handleLyricVisualTransitionEnd();
        }
    }

    function scheduleGifPreload() {
        const sources = Object.values(gifAssets);
        const loadAll = () => sources.forEach(preloadGif);
        if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
            window.requestIdleCallback(loadAll, { timeout: 2500 });
        } else {
            setTimeout(loadAll, 800);
        }
    }

    const loopingBgs = [
        { selector: '.bg5', speed: 0.3 },
        { selector: '.bg6', speed: 0.22 },
        { selector: '.bg7', speed: 0.18 },
        { selector: '.bg8', speed: 0.25 },
        { selector: '.bg9', speed: 0.2 }
    ];

    const bgElements = loopingBgs.map((config) => ({
        el: document.querySelector(config.selector),
        speed: config.speed
    }));

    function animateLyric() {
        if (!lyricsContainer) return;
        lyricsContainer.classList.remove('lyric-fade');
        void lyricsContainer.offsetWidth;
        lyricsContainer.classList.add('lyric-fade');
    }

    function getLyricEffectClass(index) {
        if (!lyricEffectClasses.length) return '';
        return lyricEffectClasses[index % lyricEffectClasses.length];
    }

    function typeLyric(lyricData) {
        if (!lyricData) return;
        const { text, typingSpeed, icon } = lyricData;
        if (!lyricsContainer) return;
        clearTimeout(typingTimeout);
        lyricsContainer.innerHTML = '';
        const effectClass = getLyricEffectClass(currentLyricIndex);
        updateLyricVisual(lyricData);

        const line = document.createElement('span');
        line.className = `lyric-line ${effectClass}`.trim();
        lyricsContainer.appendChild(line);

        const iconSpan = document.createElement('span');
        iconSpan.className = `lyric-icon ${effectClass ? `${effectClass}-icon` : ''}`.trim();
        iconSpan.textContent = icon || '★';
        iconSpan.setAttribute('aria-hidden', 'true');
        lyricsContainer.appendChild(iconSpan);
        let index = 0;
        const interval = Math.max(typingSpeed || 40, 10);

        function typeNext() {
            if (index <= text.length) {
                line.textContent = text.slice(0, index);
                index += 1;
                typingTimeout = setTimeout(typeNext, interval);
            }
        }

        typeNext();
    }

    function updateLyricsByTime(relativeTime) {
        if (!lyricsContainer || !audio || !audio.duration) return;
        let newIndex = currentLyricIndex;
        for (let i = 0; i < lyrics.length; i += 1) {
            if (relativeTime >= lyrics[i].time) {
                newIndex = i;
            } else {
                break;
            }
        }

        if (newIndex !== currentLyricIndex) {
            currentLyricIndex = newIndex;
            const lyric = lyrics[currentLyricIndex];
            typeLyric(lyric);
            animateLyric();
        }
    }

    function showBg3WithTransition() {
        if (!bg3) return;
        bg3.style.transition = 'opacity 1s';
        bg3.style.opacity = '1';
    }

    function hideBg3() {
        if (!bg3) return;
        bg3.style.transition = 'opacity 1s';
        bg3.style.opacity = '0';
    }

    function showBg4WithTransition() {
        if (!bg4) return;
        bg4.style.transition = 'opacity 1s, transform 1s';
        bg4.style.opacity = '1';
        bg4.style.transform = 'translateY(180px)';
    }

    function hideBg4() {
        if (!bg4) return;
        bg4.style.transition = 'opacity 1s, transform 1s';
        bg4.style.opacity = '0';
        bg4.style.transform = 'translateY(100%)';
    }

    function updateTimedElements(relativeTime) {
        if (relativeTime >= 40) {
            showBg3WithTransition();
            showBg4WithTransition();
        } else {
            hideBg3();
            hideBg4();
        }
    }

    function updateCharacters(scrollValue) {
        characters.forEach((character) => {
            character.style.display = 'block';
            character.style.left = `${scrollValue * 10.2}px`;
            character.style.transform = `translateX(${scrollValue * 10.2}px) scale(0.5)`;
        });
    }

    function updateLoopingBgs(scrollValue) {
        bgElements.forEach((bg) => {
            if (!bg.el) return;
            const width = bg.el.offsetWidth || window.innerWidth;
            if (!width) return;
            const offset = (scrollValue * bg.speed) % width;
            const normalizedOffset = offset < 0 ? offset + width : offset;
            bg.el.style.transform = `translateX(${-normalizedOffset}px)`;
        });
    }

    function computeCurrentTime(scrollValue) {
        if (!audio || !audio.duration || audio.duration <= MUSIC_START_TIME) {
            return 0;
        }
        const scrollHeight = Math.max(document.body.scrollHeight - window.innerHeight, 1);
        const progress = Math.min(Math.max(scrollValue / scrollHeight, 0), 1);
        const effectiveDuration = audio.duration - MUSIC_START_TIME;
        return Math.min(MUSIC_START_TIME + progress * effectiveDuration, audio.duration);
    }

    function applyScrollDrivenVisuals(scrollValue, actualTime) {
        updateCharacters(scrollValue);
        updateLoopingBgs(scrollValue);
        const relativeTime = Math.max(actualTime - MUSIC_START_TIME, 0);
        updateTimedElements(relativeTime);
        updateLyricsByTime(relativeTime);
    }

    window.addEventListener('scroll', (event) => {
        if (isAudioPlaying) {
            event.preventDefault();
            window.scrollTo(0, window.scrollY);
            return;
        }

        const scrollValue = window.scrollY * scrollspeed;
        const currentTime = computeCurrentTime(scrollValue);

        if (audio && audio.duration && audio.duration > MUSIC_START_TIME) {
            const clampedTime = Math.min(Math.max(currentTime, MUSIC_START_TIME), audio.duration);
            audio.currentTime = clampedTime;
        }

        applyScrollDrivenVisuals(scrollValue, currentTime);
    }, { passive: false });

    function autoScroll() {
        if (audio && !audio.paused && audio.duration > 0) {
            isAudioPlaying = true;
            const scrollHeight = Math.max(document.body.scrollHeight - window.innerHeight, 1);
            let targetScroll = 0;
            if (audio.duration > MUSIC_START_TIME) {
                const effectiveDuration = audio.duration - MUSIC_START_TIME;
                const relativeTime = Math.max(audio.currentTime - MUSIC_START_TIME, 0);
                const progress = Math.min(relativeTime / effectiveDuration, 1);
                targetScroll = progress * scrollHeight * scrollspeed;
            }

            window.scrollTo({ top: targetScroll, behavior: 'smooth' });
            applyScrollDrivenVisuals(targetScroll, audio.currentTime);
        } else {
            isAudioPlaying = false;
        }

        requestAnimationFrame(autoScroll);
    }

    if (audio) {
        audio.addEventListener('timeupdate', () => {
            if (isAudioPlaying) {
                const relativeTime = Math.max(audio.currentTime - MUSIC_START_TIME, 0);
                updateTimedElements(relativeTime);
                updateLyricsByTime(relativeTime);
            }
        });

        audio.addEventListener('pause', () => {
            isAudioPlaying = false;
        });

        audio.addEventListener('loadedmetadata', () => {
            if (audio.duration > MUSIC_START_TIME) {
                audio.currentTime = MUSIC_START_TIME;
            }
        });
    }

    layers.forEach((layer) => {
        layer.style.willChange = 'transform';
    });

    characters.forEach((character) => {
        character.style.willChange = 'transform';
        character.style.display = 'none';
    });

    if (bg3) {
        bg3.style.opacity = '0';
    }

    if (bg4) {
        bg4.style.opacity = '0';
        bg4.style.transform = 'translateY(100%)';
    }

    scheduleGifPreload();

    if (lyrics.length > 0 && audio && lyricsContainer) {
        typeLyric(lyrics[0]);
        animateLyric();
    }

    updateLoopingBgs(window.scrollY * scrollspeed);
    requestAnimationFrame(autoScroll);
});