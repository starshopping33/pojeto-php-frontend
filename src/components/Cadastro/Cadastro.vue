<template>
  <div>
    <h2>Cadastro</h2>

    <form @submit.prevent="cadastrar">
      <div>
        <label>Nome:</label>
        <input v-model="nome" type="text">
      </div>

      <div>
        <label>Email:</label>
        <input v-model="email" type="email">
      </div>

      <div>
        <label>Senha:</label>
        <input v-model="senha" type="password">
      </div>

      <button type="submit">Cadastrar</button>
    </form>

    <p v-if="mensagem">{{ mensagem }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'   

const nome = ref('')
const email = ref('')
const senha = ref('')
const mensagem = ref('')

async function cadastrar() {        
  if (!nome.value || !email.value || !senha.value) {
    mensagem.value = "Preencha todos os campos!"
    return
  }

  try {
    const payload = {
      name: nome.value,
      email: email.value,
      password: senha.value,
    }

    const response = await axios.post(
      "http://127.0.0.1:8000/api/register",
      payload
    )

    mensagem.value = "Cadastro realizado com sucesso!"

  } catch (error) {
    mensagem.value = "Erro ao cadastrar!"
  }
}
</script>
