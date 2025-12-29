import 'styled-components';

declare module 'styled-components' {
    export interface DefaultTheme {
        bgDefault: string;
        textColor: string;
        submitColor: string;
        svgColor: string;
        defaultShadow: string;
    }
}