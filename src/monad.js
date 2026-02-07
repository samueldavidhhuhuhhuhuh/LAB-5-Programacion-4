class Maybe {
    constructor(value) {
        this.__value = value;
    }

    static of(value) {
        return new Maybe(value);
    }

    isNothing() {
        return (this.__value === null || this.__value === undefined);
    }

    map(fn) {
        return this.isNothing() ? Maybe.of(null) : Maybe.of(fn(this.__value));
    }

    getOrElse(defaultValue) {
        return this.isNothing() ? defaultValue : this.__value;
    }
}

module.exports = { Maybe };