<script setup lang="ts">
import { categories, github, orderedProjects } from '@/data/portfolio'

const [featured, ...rest] = orderedProjects
</script>

<template>
  <section
    id="work"
    class="section"
  >
    <div class="shell">
      <div class="rail section-head">
        <p class="label">
          Work
        </p>
        <div>
          <h2>Products, tools, and systems I've shipped.</h2>
          <p class="lede">
            AI agents, developer tools, and platforms built for real-world use. Public projects link to
            their source on GitHub.
          </p>
        </div>
      </div>

      <article class="project featured">
        <div class="shot shot-featured">
          <img
            v-if="featured.imageSrc"
            :src="featured.imageSrc"
            :alt="featured.imageAlt ?? ''"
            decoding="async"
          >
          <div
            v-else
            class="shot-empty"
            aria-hidden="true"
          >
            <span>{{ featured.title }}</span>
          </div>
        </div>
        <div class="project-body">
          <p class="label">
            Featured · {{ categories[featured.title] }}
          </p>
          <h3>
            <a
              v-if="featured.link"
              :href="featured.link"
              target="_blank"
              rel="noopener noreferrer"
            >{{ featured.title }} <span aria-hidden="true">↗</span></a>
            <template v-else>
              {{ featured.title }}
            </template>
          </h3>
          <p class="deck">
            Around 6 MB. No runtime dependency.
          </p>
          <p class="project-desc">
            {{ featured.desc }}
          </p>
          <ul class="tech">
            <li
              v-for="technology in featured.tech"
              :key="technology"
            >
              {{ technology }}
            </li>
          </ul>
          <p
            v-if="featured.linkNote"
            class="project-note"
          >
            {{ featured.linkNote }}
          </p>
          <p
            v-for="related in featured.relatedLinks"
            :key="related.href"
            class="project-related"
          >
            <a
              :href="related.href"
              target="_blank"
              rel="noopener noreferrer"
              class="text-link"
            >{{ related.label }} <span aria-hidden="true">↗</span></a>
          </p>
        </div>
      </article>

      <div class="project-grid">
        <article
          v-for="project in rest"
          :key="project.title"
          class="project"
        >
          <div class="shot shot-card">
            <div>
              <img
                v-if="project.imageSrc"
                :src="project.imageSrc"
                :alt="project.imageAlt ?? ''"
                loading="lazy"
                decoding="async"
              >
              <span
                v-else
                class="shot-empty"
                aria-hidden="true"
              >{{ project.title }}</span>
            </div>
          </div>
          <div class="project-body">
            <p class="label">
              {{ categories[project.title] }}
            </p>
            <h3>
              <a
                v-if="project.link"
                :href="project.link"
                target="_blank"
                rel="noopener noreferrer"
              >{{ project.title }} <span aria-hidden="true">↗</span></a>
              <template v-else>
                {{ project.title }}
              </template>
            </h3>
            <p class="project-desc">
              {{ project.desc }}
            </p>
            <ul class="tech">
              <li
                v-for="technology in project.tech"
                :key="technology"
              >
                {{ technology }}
              </li>
            </ul>
            <p
              v-if="project.linkNote"
              class="project-note"
            >
              {{ project.linkNote }}
            </p>
            <p
              v-for="related in project.relatedLinks"
              :key="related.href"
              class="project-related"
            >
              <a
                :href="related.href"
                target="_blank"
                rel="noopener noreferrer"
                class="text-link"
              >{{ related.label }} <span aria-hidden="true">↗</span></a>
            </p>
          </div>
        </article>
      </div>

      <p class="more">
        <a
          :href="github"
          target="_blank"
          rel="noopener noreferrer"
          class="text-link"
        >More on GitHub <span aria-hidden="true">↗</span></a>
      </p>
    </div>
  </section>
</template>
