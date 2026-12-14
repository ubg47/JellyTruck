
"use strict";

Array.prototype.clear = function () {
    while (this.length) {
        this.pop();
    }
};

window.JellyTruck = {
    game: null,
    disableWebAudio: true,

    main: function () {
        this.game = new Phaser.Game(
            800,
            480,
            Phaser.CANVAS,
            document.body,
            window.JellyTruck.state.boot
        );

        this.game.scale.scaleMode = Phaser.ScaleManager.SHOW_ALL;
        this.game.scale.pageAlignHorizontally = true;
        this.game.scale.pageAlignVertically = true;
        this.game.scale.refresh();
    },

    state: {}
};

window.addEventListener("DOMContentLoaded", function () {
    window.JellyTruck.main();
}, false);

window.addEventListener("resize", function () {
    if (window.JellyTruck.game) {
        window.JellyTruck.game.scale.refresh();
    }
});
