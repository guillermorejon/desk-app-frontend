<template>
    <v-card elevation="3" class="pa-4 border">
        <v-card-title class="text-h5 d-flex align-center">
            <v-icon icon="mdi-office-building-plus" class="me-2" color="primary"></v-icon>
            Nueva Oficina
        </v-card-title>

        <v-divider class="my-4"></v-divider>

        <v-form ref="formRef" @submit.prevent="submitForm">
            <v-text-field v-model="formData.name" label="Nombre de la Oficina" :rules="[rules.required, rules.min]"
                variant="outlined" prepend-inner-icon="mdi-format-title"></v-text-field>

            <v-text-field v-model="formData.location" label="Ubicación" :rules="[rules.required]" variant="outlined"
                prepend-inner-icon="mdi-map-marker"></v-text-field>

            <v-file-upload density="default"></v-file-upload>

            <v-btn type="submit" color="primary" block size="large" :loading="loading" prepend-icon="mdi-content-save">
                Guardar Oficina
            </v-btn>
        </v-form>

        <v-snackbar v-model="snackbar.show" :color="snackbar.color" timeout="3000">
            {{ snackbar.text }}
        </v-snackbar>
    </v-card>
</template>

<script setup lang="ts">
import {
    VFileUpload
} from 'vuetify/labs/VFileUpload';
import { useOfficeForm } from '../../composables/admin/useOfficeForm';

const { formData, rules, formRef, submitForm, loading, snackbar } = useOfficeForm()
</script>