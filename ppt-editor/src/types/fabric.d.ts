declare module 'fabric' {
  export interface IEvent {
    e: Event;
    target?: any;
    subTargets?: any[];
    action?: string;
    isClick?: boolean;
    pointer?: { x: number; y: number };
  }

  export interface ITextOptions {
    left?: number;
    top?: number;
    fontSize?: number;
    fill?: string;
    fontFamily?: string;
    fontWeight?: string | number;
    fontStyle?: string;
    textAlign?: string;
    charSpacing?: number;
    lineHeight?: number;
    text?: string;
    [key: string]: any;
  }

  export interface IRectOptions {
    left?: number;
    top?: number;
    width?: number;
    height?: number;
    fill?: string;
    stroke?: string;
    strokeWidth?: number;
    rx?: number;
    ry?: number;
    [key: string]: any;
  }

  export interface ICircleOptions {
    left?: number;
    top?: number;
    radius?: number;
    fill?: string;
    stroke?: string;
    strokeWidth?: number;
    [key: string]: any;
  }

  export interface ILineOptions {
    stroke?: string;
    strokeWidth?: number;
    [key: string]: any;
  }

  export interface IImageOptions {
    left?: number;
    top?: number;
    scaleX?: number;
    scaleY?: number;
    [key: string]: any;
  }

  export interface ICanvasOptions {
    backgroundColor?: string;
    selection?: boolean;
    preserveObjectStacking?: boolean;
    width?: number;
    height?: number;
    [key: string]: any;
  }

  export class Canvas {
    constructor(element: HTMLCanvasElement | string, options?: ICanvasOptions);
    
    // Properties
    backgroundColor: string;
    width: number;
    height: number;
    selection: boolean;
    
    // Methods
    add(...objects: any[]): Canvas;
    remove(...objects: any[]): Canvas;
    clear(): Canvas;
    renderAll(): Canvas;
    dispose(): void;
    toJSON(): any;
    loadFromJSON(json: any, callback?: () => void): Canvas;
    getPointer(event: IEvent): { x: number; y: number };
    setActiveObject(object: any): Canvas;
    getActiveObject(): any;
    
    // Events
    on(event: string, handler: (e: IEvent) => void): Canvas;
    off(event: string, handler?: (e: IEvent) => void): Canvas;
  }

  export class IText {
    constructor(text: string, options?: ITextOptions);
    enterEditing(): IText;
    set(key: string | object, value?: any): IText;
    get(key: string): any;
  }

  export class Rect {
    constructor(options?: IRectOptions);
    set(key: string | object, value?: any): Rect;
    get(key: string): any;
  }

  export class Circle {
    constructor(options?: ICircleOptions);
    set(key: string | object, value?: any): Circle;
    get(key: string): any;
  }

  export class Line {
    constructor(points: number[], options?: ILineOptions);
    set(key: string | object, value?: any): Line;
    get(key: string): any;
  }

  export class Image {
    static fromURL(url: string, callback: (img: Image) => void, options?: IImageOptions): void;
    constructor(element: HTMLImageElement | string, options?: IImageOptions);
    set(key: string | object, value?: any): Image;
    get(key: string): any;
  }

  export namespace util {
    export namespace object {
      export function clone(obj: any, callback: (cloned: any) => void): void;
    }
  }

  export const fabric: {
    Canvas: typeof Canvas;
    IText: typeof IText;
    Rect: typeof Rect;
    Circle: typeof Circle;
    Line: typeof Line;
    Image: typeof Image;
    util: typeof util;
  };
}

// Export types for use in other files
export interface ICanvas {
  width: number;
  height: number;
  backgroundColor: string;
  selection: boolean;
  preserveObjectStacking: boolean;
  clear(): void;
  setWidth(width: number): void;
  setHeight(height: number): void;
  toJSON(): unknown;
  loadFromJSON(json: unknown, callback: () => void): void;
  renderAll(): void;
  dispose(): void;
  on(event: string, callback: (e: unknown) => void): void;
  off(event: string, callback: (e: unknown) => void): void;
  getPointer(e: unknown): { x: number; y: number };
  add(object: unknown): void;
  setActiveObject(object: unknown): void;
}

export interface IText {
  enterEditing(): void;
}

export interface IRect {}

export interface ICircle {}

export interface ILine {}

export interface IImageInstance {
  set(props: object): void;
}


