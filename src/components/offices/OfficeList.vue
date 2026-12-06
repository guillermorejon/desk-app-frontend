<template>
    <div class="office-selector">
        <label for="office-select">Selecciona tu oficina:</label>

        <div class="select-wrapper">
            <select id="office-select" v-model="selectedId" @change="handleOfficeChange"
                :disabled="officeStore.loading">

                <option v-for="office in officeStore.offices" :key="office.id" :value="office.id">
                    {{ office.name }} ({{ office.location }})
                </option>
            </select>

            <span v-if="officeStore.loading" class="loader"> Cargando...</span>
        </div>

        <p v-if="officeStore.error" class="error-msg">{{ officeStore.error }}</p>
    </div>
</template>
<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useDesksStore } from '../../stores/desks'
import { useOfficeStore } from '../../stores/office'

const officeStore = useOfficeStore()
const desksStore = useDesksStore()

const selectedId = ref(desksStore.officeId)

onMounted(async () => {
    if (officeStore.offices.length === 0) {
        await officeStore.fetchOffices()
    }

    if (!desksStore.officeId && officeStore.offices.length > 0) {
        const firstId = officeStore.offices[0]?.id


        if (firstId) {
            selectedId.value = firstId
            desksStore.setOffice(firstId)
        }
    }
})

const handleOfficeChange = () => {
    if (selectedId.value) {
        desksStore.setOffice(selectedId.value)
    }
}

watch(() => desksStore.officeId, (newId) => {
    selectedId.value = newId
})
</script>
<style scoped>
.office-selector {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

label {
    font-weight: bold;
    color: #333;
}

select {
    padding: 0.6rem;
    border-radius: 8px;
    border: 1px solid #ccc;
    background-color: white;
    font-size: 1rem;
    width: 100%;
    max-width: 300px;
    cursor: pointer;
}

select:disabled {
    background-color: #f5f5f5;
    cursor: not-allowed;
}

.error-msg {
    color: #d9534f;
    font-size: 0.9rem;
}

.loader {
    font-size: 0.8rem;
    color: #666;
    margin-left: 10px;
}
</style>