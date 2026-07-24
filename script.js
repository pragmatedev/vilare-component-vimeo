document.addEventListener('alpine:init', () => {
  window.Alpine.data('component_background', () => {
    let player = null;
    let observer = null;

    return {
      video: '',
      caption: '',
      autoplay: true,

      isVisible: false,
      isInitialized: false,
      isVideoLoaded: false,

      init() {
        this.video = this.$el.dataset.video || '';
        this.caption = this.$el.dataset.caption || '';
        this.autoplay = this.$el.dataset.autoplay === 'true';

        if (!this.video) {
          return;
        }

        this.setupVisibility();
        this.onResize = () => this.adjustPlayer();
        window.addEventListener('resize', this.onResize);
      },

      destroy() {
        this.clearVisibility();

        if (this.onResize) {
          window.removeEventListener('resize', this.onResize);
        }

        if (player) {
          player.destroy().catch(() => undefined);
          player = null;
        }
      },

      setupVisibility() {
        observer = new window.IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                this.isVisible = true;
                this.loadVideo();

                if (this.autoplay && player) {
                  player.play().catch(() => undefined);
                }

                return;
              }

              this.isVisible = false;

              if (player) {
                player.pause().catch(() => undefined);
              }
            });
          },
          {
            threshold: 0,
          },
        );

        observer.observe(this.$el);
      },

      clearVisibility() {
        if (observer) {
          observer.disconnect();
        }

        observer = null;
      },

      async loadVideo() {
        if (this.isInitialized) {
          return;
        }

        this.isInitialized = true;

        const container = this.$refs.player;

        if (!container) {
          this.isInitialized = false;

          return;
        }

        try {
          await this.loadVimeo();

          player = new window.Vimeo.Player(container, {
            id: this.video,
            autopause: false,
            background: this.autoplay,
            controls: !this.autoplay,
            dnt: true,
            loop: this.autoplay,
            muted: this.autoplay,
            title: false,
            byline: false,
            portrait: false,
          });

          if (this.caption) {
            const iframe = container.querySelector('iframe');

            if (iframe) {
              iframe.setAttribute('title', this.caption);
            }
          }

          player.on('playing', () => {
            this.isVideoLoaded = true;
            this.adjustPlayer();
          });

          await player.ready();
          this.adjustPlayer();

          if (!this.autoplay) {
            this.isVideoLoaded = true;
            await player.pause().catch(() => undefined);

            return;
          }

          if (!this.isVisible) {
            return;
          }

          await player.setMuted(true);
          await player.play().catch(() => undefined);
        } catch (error) {
          this.isInitialized = false;
        }
      },

      async loadVimeo() {
        if (window.Vimeo && window.Vimeo.Player) {
          return;
        }

        const existing = document.getElementById('vimeo-player-js');

        if (existing) {
          if (window.Vimeo && window.Vimeo.Player) {
            return;
          }

          await new Promise((resolve) => {
            existing.addEventListener('load', () => resolve(), { once: true });
          });

          return;
        }

        await new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.id = 'vimeo-player-js';
          script.src = 'https://player.vimeo.com/api/player.js';
          script.async = true;
          script.onload = () => resolve();
          script.onerror = () => reject(new Error('Failed to load Vimeo Player SDK'));
          document.head.appendChild(script);
        });
      },

      adjustPlayer() {
        if (!this.$refs.player) {
          return;
        }

        const iframe = this.$refs.player.querySelector('iframe');

        if (!iframe) {
          return;
        }

        const containerWidth = this.$el.offsetWidth;
        const containerHeight = this.$el.offsetHeight;
        const containerAspectRatio = containerWidth / containerHeight;
        const videoAspectRatio = 16 / 9;

        if (containerAspectRatio < videoAspectRatio) {
          iframe.style.setProperty('width', `${containerHeight * videoAspectRatio}px`);
          iframe.style.setProperty('height', `${containerHeight}px`);
        } else if (containerAspectRatio > videoAspectRatio) {
          iframe.style.setProperty('width', `${containerWidth}px`);
          iframe.style.setProperty('height', `${containerWidth / videoAspectRatio}px`);
        } else {
          iframe.style.setProperty('width', '100%');
          iframe.style.setProperty('height', '100%');
        }
      },
    };
  });
});
