<template>
	<div style="margin-right: 12px">
		<a-space>
			<BtnGroup></BtnGroup>
			<AvatarDropdown></AvatarDropdown>
		</a-space>
	</div>
</template>

<script setup >
import BtnGroup from './BtnGroup'
import AvatarDropdown from './AvatarDropdown'

const props = defineProps({
	currentUser: {
		type: Object,
		default: () => ({}),
	},
})


</script>
