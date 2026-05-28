<template>
	<div style="border: 1px solid #ccc">
		<Toolbar style="border-bottom: 1px solid #ccc" :editor="editorRef" :defaultConfig="toolbarConfig" />
		<Editor
			style="height: 300px; overflow-y: hidden"
			v-model="value"
			:defaultConfig="editorConfig"
			@onCreated="handleCreated"
			@onChange="handleChange" />
	</div>
</template>

<script setup>
import "@wangeditor/editor/dist/css/style.css";
import { Editor, Toolbar } from "@wangeditor/editor-for-vue";

const value = defineModel();
const props = defineProps({
	disabled: Boolean,
	placeholder: String,
});
const emit = defineEmits(["onChange"]);
const editorRef = shallowRef();

// 工具栏选项
const toolbarConfig = {
	excludeKeys: ["fullScreen"], // 此处不需要的工具栏选项
};

// 编辑器配置
const editorConfig = {
	placeholder: props.placeholder || "请输入内容...",
	hoverbarKeys: {
		image: {
			// 清空 image 元素的 hoverbar
			menuKeys: [],
		},
	},
};

const handleCreated = editor => {
	editorRef.value = editor; 

	watch(
		() => props.disabled,
		newVal => {
			if (!newVal) return;
			const editor = editorRef.value;
			if (editor == null) return;
			editor.disable();
		},
		{ immediate: true }
	);
};

const handleChange = editor => {
	emit("onChange", editor.getHtml());
};

onBeforeUnmount(() => {
	const editor = editorRef.value;
	if (editor == null) return;
	editor.destroy();
});
</script>
