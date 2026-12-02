<script setup lang="ts">
const root = ref<SVGSVGElement | null>(null);
const path = ref<SVGPathElement | null>(null);
const height = ref(0);
const width = ref(1);
const pathData = ref("");
const progress = ref(1);
let frame = 0;
let preference: MediaQueryList | undefined;
let resizeObserver: ResizeObserver | undefined;
let mutationObserver: MutationObserver | undefined;

const update = () => {
  frame = 0;
  const page = root.value?.parentElement;
  const end = page?.querySelector<HTMLElement>("[data-journey-end]");
  if (!page || !end) return;
  const pageTop = page.getBoundingClientRect().top + window.scrollY;
  height.value = Math.max(1, end.offsetTop + Math.min(32, end.offsetHeight / 4));
  width.value = page.clientWidth;
  const tops = Array.from(page.querySelectorAll<HTMLElement>(":scope > section"))
    .filter((section) => section.getClientRects().length > 0)
    .map((section) => section.offsetTop)
    .filter((top) => top > 0 && top < height.value)
    .sort((a, b) => a - b);
  const stops = [0, ...tops];
  const left = width.value * .08;
  const right = width.value * .92;
  let nextPath = `M ${left} 0`;
  for (let i = 1; i < stops.length; i++) {
    const start = stops[i - 1]!;
    const finish = stops[i]!;
    const mid = (start + finish) / 2;
    nextPath += ` C ${left} ${start + (mid - start) * .55}, ${right} ${start + (mid - start) * .45}, ${right} ${mid}`;
    nextPath += ` S ${left} ${mid + (finish - mid) * .45}, ${left} ${finish}`;
  }
  const last = stops.at(-1) ?? 0;
  const finalX = width.value / 2;
  const finalGap = Math.max(0, height.value - last);
  nextPath += ` C ${left} ${last + finalGap * .65}, ${finalX - width.value * .12} ${height.value}, ${finalX} ${height.value}`;
  if (pathData.value !== nextPath) {
    pathData.value = nextPath;
    nextTick(schedule);
    return;
  }
  if (preference?.matches || !path.value) {
    progress.value = 1;
    return;
  }
  try {
    const length = path.value.getTotalLength();
    if (!length) return;
    const target = Math.max(0, Math.min(height.value, window.scrollY + window.innerHeight * .72 - pageTop));
    let low = 0;
    let high = length;
    for (let i = 0; i < 20; i++) {
      const mid = (low + high) / 2;
      if (path.value.getPointAtLength(mid).y < target) low = mid;
      else high = mid;
    }
    progress.value = high / length;
  } catch {
    // Keep the decorative line harmless if a browser cannot measure the path.
    progress.value = 1;
  }
};

const schedule = () => {
  if (!frame) frame = requestAnimationFrame(update);
};

onMounted(() => {
  preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  preference.addEventListener("change", schedule);
  const page = root.value?.parentElement;
  if (page && "ResizeObserver" in window) {
    resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(page);
  }
  if (page && "MutationObserver" in window) {
    mutationObserver = new MutationObserver(schedule);
    mutationObserver.observe(page, { childList: true });
  }
  schedule();
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", schedule);
  window.removeEventListener("resize", schedule);
  preference?.removeEventListener("change", schedule);
  resizeObserver?.disconnect();
  mutationObserver?.disconnect();
  if (frame) cancelAnimationFrame(frame);
});
</script>

<template>
  <svg ref="root" :class="[$style.JourneyLine, $style.root]" :style="height ? { height: `${height}px` } : undefined" :viewBox="`0 0 ${width} ${height || 1}`" aria-hidden="true">
    <path ref="path" :d="pathData" pathLength="1" :style="{ strokeDashoffset: 1 - progress }" />
    <circle :cx="width / 2" :cy="height" r="3" :class="$style.endPoint" :style="{ opacity: progress > .995 ? 1 : 0 }" />
  </svg>
</template>

<style module lang="scss">
.JourneyLine {
  --component-root: 1;
}

.root {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;
  overflow: visible;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.root path {
  fill: none;
  stroke: #18817c;
  stroke-opacity: .45;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  vector-effect: non-scaling-stroke;
  transition: stroke-dashoffset .35s ease-out;
}

.endPoint {
  fill: #18817c;
  transition: opacity .3s ease;
}

.root path {
  @media (max-width: 719px) {
    stroke-opacity: .35;
  }
}

.root path, .endPoint {
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}
</style>
