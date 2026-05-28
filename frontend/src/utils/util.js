
//传入十六进制颜色值，返回RGB颜色值
export const useRgb = (hex) => {
	hex = hex.replace("#", "");
	const r = parseInt(hex.substring(0, 2), 16);
	const g = parseInt(hex.substring(2, 4), 16);
	const b = parseInt(hex.substring(4, 6), 16);

	// 返回红、绿、蓝三个通道的值
	return [r, g, b];
}
