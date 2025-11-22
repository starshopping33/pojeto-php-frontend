<template>
  <nav style="display: flex; gap: 20px; padding: 15px; background: #333; color: white;">
    <router-link to="/" class="nav-item">Home</router-link>
    <router-link to="/cadastro" class="nav-item">Cadastro</router-link>
    <router-link to="/login" class="nav-item">Login</router-link>
  </nav>
</template>

<style scoped>
.nav-item {
  color: white;
  text-decoration: none;
  font-weight: bold;
}

.nav-item:hover {
  text-decoration: underline;
}
</style>
