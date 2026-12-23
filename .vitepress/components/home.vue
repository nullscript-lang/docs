<script setup>
import { VPButton } from "vitepress/theme-without-fonts";
import CopyCommand from "./copy-command.vue";
import { commands, mistakes, translations, words } from "./home-examples.js";
import HomeSection from "./home-section.vue";
import Icon from "./icon.vue";
import KeywordWord from "./keyword-word.vue";
import MorphDemo from "./morph-demo.vue";
</script>

<template>
  <div class="home">
    <section class="ns-container hero">
      <div>
        <h1 data-reveal-load>JavaScript’s closest cousin</h1>
        <p class="tagline" data-reveal-load style="--reveal-order: 1">
          NullScript is a parody language you can already read. Its keywords
          look like the ones they replace, and it compiles to plain JavaScript.
        </p>
        <div class="actions" data-reveal-load style="--reveal-order: 2">
          <VPButton text="Get started" href="/guide/introduction" />
          <VPButton theme="alt" text="Open the playground" href="/playground" />
        </div>
      </div>
      <div class="demo" data-reveal-load style="--reveal-order: 2">
        <MorphDemo />
      </div>
    </section>

    <HomeSection
      title="You already know the words"
      link="/reference/keywords"
      link-text="Look up any word"
    >
      <template #description>
        Most keywords contain the JavaScript word they replace, or its
        beginning. Built-in names such as <code>Map</code> and
        <code>fetch</code> do not change at all.
      </template>
      <dl class="card pairs">
        <div v-for="word in words" :key="word.javascript">
          <dt>{{ word.javascript }}</dt>
          <dd><KeywordWord v-bind="word" /></dd>
        </div>
      </dl>
    </HomeSection>

    <HomeSection
      title="Only keywords change"
      link="/guide/basic-concepts"
      link-text="See how keywords work"
    >
      <template #description>
        Strings, comments, and property names are left alone, even when they
        contain a keyword. Ordinary JavaScript comes out, with the same line
        numbers and no runtime library.
      </template>
      <dl class="card pairs">
        <div v-for="line in translations" :key="line.nullscript">
          <dt>{{ line.nullscript }}</dt>
          <dd>{{ line.javascript }}</dd>
        </div>
      </dl>
    </HomeSection>

    <HomeSection
      title="Errors that teach"
      link="/reference/errors"
      link-text="Read every message"
    >
      <template #description>
        Type <code>const</code> and the compiler answers with the line, the
        column, and the word to use instead. It catches likely mistakes too.
      </template>
      <dl class="card messages">
        <div v-for="mistake in mistakes" :key="mistake.code">
          <dt>{{ mistake.code }}</dt>
          <dd>{{ mistake.message }}</dd>
        </div>
      </dl>
    </HomeSection>

    <HomeSection
      title="Move in, and move out again"
      link="/guide/migration"
      link-text="Convert a project"
    >
      <template #description>
        <code>nsc convert</code> rewrites JavaScript as NullScript, compiles it
        back, and stops if the two do not match. <code>nsc build</code> gives
        you the JavaScript again.
      </template>
      <dl class="card pairs">
        <div v-for="entry in commands" :key="entry.command">
          <dt>{{ entry.command }}</dt>
          <dd>{{ entry.result }}</dd>
        </div>
      </dl>
    </HomeSection>

    <HomeSection title="Questions people ask">
      <template #description>
        Something else? Read the <a href="/community/faq">other answers</a>.
      </template>
      <div class="questions">
        <details>
          <summary>Is it a joke?<Icon name="plus" /></summary>
          <p>
            The words are. The compiler is not. It reads code token by token,
            tracks scopes, writes source maps, and is tested against thousands
            of published JavaScript files.
          </p>
        </details>
        <details>
          <summary>Should I use it at work?<Icon name="plus" /></summary>
          <p>
            Ask your team first, because it is still a parody language. If they
            say no, keep the compiled JavaScript and delete the rest.
          </p>
        </details>
        <details>
          <summary>Can I use npm packages?<Icon name="plus" /></summary>
          <p>
            Yes, all of them, and every Node.js module. NullScript and
            JavaScript files can share a project.
          </p>
        </details>
        <details>
          <summary>Is it slower than JavaScript?<Icon name="plus" /></summary>
          <p>
            No. The output is the JavaScript you would have written, with no
            library added.
          </p>
        </details>
        <details>
          <summary>Does it support TypeScript?<Icon name="plus" /></summary>
          <p>
            No. Type annotations and interfaces are errors in
            <code>.ns</code> files.
          </p>
        </details>
      </div>
    </HomeSection>

    <section class="ns-container start">
      <div data-reveal>
        <div>
          <h2>Write your first program</h2>
          <p>
            You need
            <a
              href="https://nodejs.org"
              target="_blank"
              rel="noopener noreferrer"
              >Node.js<span class="visually-hidden">
                (opens in a new tab)</span
              ></a
            >
            18 or higher
          </p>
        </div>
        <div class="install">
          <CopyCommand command="npm install -g nullscript" />
          <VPButton text="Quick start" href="/guide/getting-started" />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  display: grid;
  gap: 3rem;
  align-items: center;
  padding-block: 3rem 5rem;
}

h1 {
  font-size: clamp(2.25rem, 10vw, 3.25rem);
  font-weight: 600;
  line-height: 1.04;
  letter-spacing: -0.03em;
  text-wrap: balance;
}

.tagline {
  max-width: 32rem;
  margin-top: 1.5rem;
  color: var(--vp-c-text-2);
  font-size: 1.125rem;
  line-height: 1.625;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2rem;
}

.demo {
  width: 100%;
  min-width: 0;
  max-width: 42rem;
}

.card {
  overflow: hidden;
  margin: 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.75rem;
  background: var(--vp-c-bg-elv);
}

.card > div {
  display: grid;
  gap: 0.25rem;
  padding: 1rem 1.25rem;
}

.card > div + div {
  border-top: 1px solid var(--vp-c-divider);
}

dt,
dd {
  min-width: 0;
  margin: 0;
  overflow-wrap: anywhere;
}

dt,
.pairs dd {
  font-family: var(--vp-font-family-mono);
  font-size: 0.875rem;
  line-height: 1.5rem;
}

.pairs dt {
  color: var(--vp-c-text-2);
}

.pairs dd {
  font-weight: 500;
}

.messages dd {
  color: var(--vp-c-text-2);
  font-size: 0.9375rem;
  line-height: 1.5rem;
}

.questions {
  border-top: 1px solid var(--vp-c-divider);
}

details {
  border-bottom: 1px solid var(--vp-c-divider);
}

summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 3.5rem;
  padding-block: 0.75rem;
  font-size: 1.0625rem;
  font-weight: 500;
  list-style: none;
  cursor: pointer;
}

summary::-webkit-details-marker {
  display: none;
}

summary:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

summary svg {
  color: var(--vp-c-text-3);
  transition: rotate 180ms var(--ns-ease);
}

details[open] summary svg {
  rotate: 45deg;
}

details p {
  max-width: 36rem;
  padding-bottom: 1.25rem;
  color: var(--vp-c-text-2);
  line-height: 1.625;
}

details code {
  font-family: var(--vp-font-family-mono);
  font-size: 0.9em;
}

.start {
  padding-block: 3.5rem;
}

.start > div {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding-top: 3.5rem;
  border-top: 1px solid var(--vp-c-divider);
}

.start h2 {
  font-size: 1.875rem;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.025em;
}

.start p {
  margin-top: 0.75rem;
  color: var(--vp-c-text-2);
  font-size: 1.0625rem;
}

.start p a {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 0.25rem;
}

.install {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
  min-width: 0;
}

@media (min-width: 40rem) {
  h1 {
    font-size: 3.5rem;
  }

  .pairs > div {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: baseline;
    gap: 1.5rem;
  }

  .messages > div {
    grid-template-columns: 11.5rem minmax(0, 1fr);
    gap: 1.5rem;
  }

  .install {
    flex-direction: row;
    align-items: center;
  }
}

@media (min-width: 48rem) {
  .hero {
    padding-top: 4rem;
  }

  .tagline {
    font-size: 1.25rem;
  }

  .start {
    padding-block: 5rem;
  }

  .start > div {
    padding-top: 5rem;
  }

  .start h2 {
    font-size: 2.25rem;
  }
}

@media (min-width: 64rem) {
  .hero {
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
    gap: 3.5rem;
    min-height: calc(100svh - var(--vp-nav-height));
    padding-block: 3rem;
  }

  .demo {
    max-width: none;
  }

  .start > div {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}
</style>
