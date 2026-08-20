type IntercomProviderOptions = {
    sdk?: Record<string, any>;
    test?: boolean;
    testopts?: Record<string, any>;
};
declare function IntercomProvider(this: any, options: IntercomProviderOptions): {
    exports: {
        sdk: () => any;
    };
};
export default IntercomProvider;
