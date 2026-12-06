<template>

    <v-avatar :size="size">

        <v-img
            :src="currentSrc"
            cover
            @error="onImageError"
        />

    </v-avatar>

</template>

<script setup lang="ts">

import { ref, watch } from 'vue'
import defaultAvatar from '@/assets/default-avatar.png'

const props = defineProps<{
    src?: string | null
    size?: number | string
}>()

const DEFAULT_AVATAR = defaultAvatar

const currentSrc = ref(
    props.src || DEFAULT_AVATAR
)

watch(
    () => props.src,
    (newSrc) => {

        currentSrc.value =
            newSrc || DEFAULT_AVATAR
    }
)

const onImageError = () => {

    currentSrc.value = DEFAULT_AVATAR
}

</script>