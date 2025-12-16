// Mock global de console para evitar ruido en las pruebas
if (typeof console === 'undefined') {
    console = {
        log: function() {},
        error: function() {},
        warn: function() {}
    };
}