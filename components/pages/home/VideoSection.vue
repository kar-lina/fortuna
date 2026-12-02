<script setup lang="ts">
// Вставьте адрес плеера из пункта «Поделиться → Встроить» в VK Видео.
const videoEmbedUrl = "";
const validEmbedUrl = computed(() => {
  try {
    const url = new URL(videoEmbedUrl);
    return url.protocol === "https:" && ["vk.com", "vkvideo.ru"].includes(url.hostname) && url.pathname === "/video_ext.php" ? url.href : "";
  } catch {
    return "";
  }
});
</script>

<template>
  <section id="video" class="section" :class="$style.VideoSection">
    <div class="container">
      <div :class="$style.layout">
        <div :class="$style.copy">
          <p :class="$style.label">FORTUNA В ДВИЖЕНИИ</p>
          <h2>Почувствуйте<br><em>ритм студии.</em></h2>
          <p>Занятия, выступления и моменты, ради которых хочется танцевать. Загляните в нашу жизнь и познакомьтесь с атмосферой студии.</p>
          <a href="https://vk.com/fortuna_dance" target="_blank" rel="noopener noreferrer">Мы ВКонтакте ↗</a>
        </div>
        <div :class="$style.player">
          <iframe v-if="validEmbedUrl" :src="validEmbedUrl" title="Видео студии «Фортуна»" loading="lazy" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen />
          <div v-else :class="$style.placeholder"><span aria-hidden="true">▶</span><p>Смотрите наши видео ВКонтакте</p><a href="https://vk.com/fortuna_dance" target="_blank" rel="noopener noreferrer">Открыть сообщество ↗</a></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style module lang="scss">
.VideoSection {
  --component-root: 1;
}

.layout {
  display: grid;
  grid-template-columns: .8fr 1.2fr;
  align-items: center;
  gap: clamp(3rem, 5vw, 7rem);
  padding: clamp(2.4rem, 5vw, 6rem);
  border-radius: .8rem;
  background: #102d2b;
  color: white;
}

.label {
  font-size: 1.2rem;
  letter-spacing: .16em;
  color: #a4d5ce;
}

.copy h2 {
  margin: 2rem 0;
  font-size: clamp(3.2rem, 4vw, 5.6rem);
  line-height: 1;
  letter-spacing: -.04em;
}

.copy h2 em {
  font-style: normal;
  color: #a4d5ce;
}

.copy p:not(.label) {
  max-width: 45rem;
  font-size: 1.7rem;
  line-height: 1.5;
  color: rgb(255 255 255 / 75%);
}

.copy a, .placeholder a {
  display: inline-block;
  margin-top: 2rem;
  color: white;
  text-underline-offset: .5rem;
}

.player {
  overflow: hidden;
  aspect-ratio: 16 / 9;
  border-radius: .8rem;
  background: #071b1a;
}

.player iframe {
  width: 100%;
  height: 100%;
  border: 0;
}

.placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 2rem;
  background: linear-gradient(135deg, #245b56, #071b1a);
  text-align: center;
  flex-direction: column;
}

.placeholder span {
  display: grid;
  width: 6rem;
  height: 6rem;
  border-radius: 50%;
  border: 1px solid rgb(255 255 255 / 60%);
  place-items: center;
}

.placeholder p {
  margin: 1.6rem 0 0;
  font-size: 1.6rem;
}

.layout {
  @include respond-to(tablet-medium) {
    grid-template-columns: 1fr;
  }
}

.layout {
  @include respond-to(mobile) {
    border-radius: .8rem;
  }
}

.player {
  @include respond-to(mobile) {
    border-radius: 1.4rem;
  }
}

.copy h2 {
  @include respond-to(mobile) {
    font-size: clamp(2.8rem, 8vw, 3.4rem);
    line-height: 1.1;
  }
}

.copy p:not(.label) {
  @include respond-to(mobile) {
    font-size: 1.6rem;
  }
}
</style>
