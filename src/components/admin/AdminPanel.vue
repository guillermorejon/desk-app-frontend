<template>
    <v-container class="bg-grey-lighten-4 fill-height" fluid>
        <v-responsive max-width="1200" class="mx-auto">
            <h2 class="text-h5 font-weight-bold mb-6 text-grey-darken-3">Menú de Acciones</h2>
            <v-row>
                <v-col v-for="(item, i) in acciones" :key="i" cols="12" md="6">
                    <v-card variant="flat" class="pa-6 rounded-lg height-100">
                        <div class="d-flex flex-column align-start">

                            <v-avatar :color="item.color" size="70" class="mb-6">
                                <v-icon :icon="item.icon" size="32" :color="item.iconColor"></v-icon>
                            </v-avatar>

                            <h3 class="text-h6 font-weight-bold mb-4">{{ item.titulo }}</h3>
                            <p class="text-body-2 text-grey-darken-1 mb-6">
                                {{ item.descripcion }}
                            </p>

                            <v-btn variant="text" color="orange-darken-2" class="px-0 font-weight-bold"
                                append-icon="mdi-arrow-right" :to="item.ruta">
                                {{ item.textoBoton }}
                            </v-btn>

                        </div>
                    </v-card>
                </v-col>
            </v-row>
        </v-responsive>
    </v-container>
</template>

<script setup lang="ts">
const acciones = [
    {
        titulo: 'Administración de sitios',
        textoBoton: 'IR',
        descripcion: 'Crear o modificar puestos',
        icon: 'mdi-desk-lamp',
        color: 'orange-lighten-5',
        iconColor: 'orange-darken-3',
        ruta: { name: 'AdminDeskManager' }
    },
    {
        titulo: 'Administrar oficinas',
        textoBoton: 'IR',
        descripcion: 'Añadir y/o eliminar oficinas nuevas, cambiar planos',
        icon: 'mdi mdi-office-building-cog-outline',
        color: 'orange-lighten-5',
        iconColor: 'orange-darken-3',
        ruta: { name: 'OfficeAdministrator' }
    },

]
</script>

<style scoped>
.height-100 {
    height: 100%;
}
</style>