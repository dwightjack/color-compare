import { type ParentProps, createContext, createUniqueId, useContext, createStore } from 'solid-js';

export const formats = ['hex', 'rgb', 'hsl', 'oklab', 'oklch'] as const;
export type Format = (typeof formats)[number];
export interface Color {
	id: string;
	code: string;
}

export function createColorStore() {
	console.log('sss');
	const [state, setState] = createStore({
		colors: [
			{
				id: createUniqueId(),
				code: '#bb3e3e',
			},
		] as Color[],
		format: 'hex' as Format,
	});

	return [
		state,
		{
			updateColor(id: string, newCode: string) {
				setState((draft) => {
					const color = draft.colors.find((color) => color.id === id);
					if (color) {
						color.code = newCode;
					}
				});
			},

			add() {
				setState((draft) => {
					draft.colors.push({ id: createUniqueId(), code: draft.colors.at(-1)!.code });
				});
			},

			remove(id: string) {
				setState((draft) => {
					const idx = draft.colors.findIndex((color) => color.id === id);
					if (idx !== -1) {
						draft.colors.splice(idx, 1);
					}
				});
			},

			setFormat(format: Format) {
				setState((draft) => {
					draft.format = format;
				});
			},
			toggleFormat() {
				setState((draft) => {
					const current = formats.indexOf(draft.format);
					if (current === -1) {
						return;
					}
					let next = current + 1;
					if (next === formats.length) {
						next = 0;
					}
					draft.format = formats[next];
				});
			},
		},
	] as const;
}

export const makeColorsContext = () => createColorStore();

type ColorsContextType = ReturnType<typeof makeColorsContext>;
export const ColorsContext = createContext<ColorsContextType>();

export function ColorsProvider(props: ParentProps) {
	const colorStore = createColorStore();

	return <ColorsContext value={colorStore}>{props.children}</ColorsContext>;
}

export function useColors() {
	return useContext(ColorsContext);
}
