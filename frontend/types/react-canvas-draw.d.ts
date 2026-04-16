declare module 'react-canvas-draw' {
    import { Component, RefObject } from 'react';

    interface CanvasDrawProps {
        ref?: RefObject<any>;
        onChange?: (canvas: any) => void;
        loadTimeOffset?: number;
        lazyRadius?: number;
        brushRadius?: number;
        brushColor?: string;
        catenaryColor?: string;
        gridColor?: string;
        backgroundColor?: string;
        hideGrid?: boolean;
        canvasWidth?: number;
        canvasHeight?: number;
        disabled?: boolean;
        imgSrc?: string;
        saveData?: string;
        immediateLoading?: boolean;
        hideInterface?: boolean;
        className?: string;
        style?: React.CSSProperties;
    }

    class CanvasDraw extends Component<CanvasDrawProps> {
        clear(): void;
        undo(): void;
        getSaveData(): string;
        getDataURL(): string;
        loadSaveData(saveData: string, immediate: boolean): void;
    }

    export default CanvasDraw;
} 