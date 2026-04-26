<template>
  <div id="root">
    <header>
      <RouterLink to="/" class="brand">Memoria</RouterLink>
    </header>
    <main>
      <RouterView />
    </main>
  </div>
</template>

<style>
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: Georgia, 'Times New Roman', serif;
  background: #faf9f7;
  color: #1a1a1a;
  line-height: 1.7;
}

#root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

header {
  padding: 1.25rem 2rem;
  border-bottom: 1px solid #e5e2db;
  background: #fff;
}

.brand {
  font-size: 1.4rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-decoration: none;
  color: #1a1a1a;
}

main {
  flex: 1;
  padding: 3rem 1rem;
  max-width: 680px;
  margin: 0 auto;
  width: 100%;
}

h1 { font-size: 1.75rem; margin-bottom: 0.5rem; }
h2 { font-size: 1.3rem; margin-bottom: 1rem; }

.card {
  background: #fff;
  border: 1px solid #e5e2db;
  border-radius: 8px;
  padding: 2rem;
  margin-bottom: 1.5rem;
}

.btn {
  display: inline-block;
  padding: 0.65rem 1.5rem;
  background: #1a1a1a;
  color: #fff;
  border: none;
  border-radius: 5px;
  font-size: 1rem;
  font-family: inherit;
  cursor: pointer;
  transition: background 0.15s;
}

.btn:hover { background: #333; }
.btn:disabled { background: #999; cursor: not-allowed; }

.btn-secondary {
  background: transparent;
  color: #1a1a1a;
  border: 1px solid #ccc;
}
.btn-secondary:hover { background: #f0ede8; }

input, textarea {
  width: 100%;
  padding: 0.65rem 0.9rem;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 1rem;
  font-family: inherit;
  background: #fff;
  margin-bottom: 1rem;
}

textarea { resize: vertical; min-height: 120px; }

label { display: block; font-size: 0.9rem; margin-bottom: 0.3rem; color: #555; }

.topic-badge {
  display: inline-block;
  padding: 0.2rem 0.7rem;
  background: #f0ede8;
  border-radius: 20px;
  font-size: 0.8rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #666;
  margin-bottom: 1rem;
}

.narrative {
  white-space: pre-wrap;
  line-height: 1.9;
  font-size: 1.05rem;
}

.muted { color: #888; font-size: 0.9rem; }

.error { color: #b91c1c; font-size: 0.9rem; margin-top: 0.5rem; }
</style>
