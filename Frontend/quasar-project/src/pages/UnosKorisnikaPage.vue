<template>
  <q-page class="flex flex-center">
<div class="q-pa-md" style="max-width: 400px">
  <q-form class="q-gutter-md">
    <q-input
      filled
      v-model="name"
      label="Vase ime*"
      hint="Ime"
      lazy-rules
      :rules="[val => (val && val.length > 0) || 'Please type something']"
    />

    <q-input
      filled
      v-model="surname"
      label="Vase prezime*"
      hint="Prezime"
      lazy-rules
      :rules="[val => (val && val.length > 0) || 'Please type something']"
    />

    <div>
    <q-btn label="Spremi" type="submit" color="primary" @click="onSubmit" />
    </div>
  </q-form>
</div>
  </q-page>
</template>

<script setup>
import { useQuasar } from 'quasar'
import { ref } from 'vue'

const $q = useQuasar()

const name = ref(null)
const surname = ref(null)

function onSubmit() {
console.log('Uneseni podatci:')
console.log('Ime:', name.value)
console.log('Prezime', surname.value)
}
</script>
