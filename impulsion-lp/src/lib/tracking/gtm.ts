type PushDataLayer = Record<string, unknown>;

declare global {
    interface Window {
        dataLayer: PushDataLayer[];
    }
}

export const pushToDataLayer = (data: PushDataLayer): void => {
    if (typeof window === "undefined") return;

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(data);
};

export const initGTM = (gtmId: string): string => {
    if (!gtmId) return "";

    return `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`;
};
