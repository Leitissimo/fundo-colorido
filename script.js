function mudar() {
    var cor = getComputedStyle(document.documentElement).getPropertyValue('--color')
    var random = Math.floor(Math.random()*256)
    var random2 = Math.floor(Math.random()*256)
    var random3 = Math.floor(Math.random()*256)
    document.documentElement.style.setProperty("--color", "rgb("+random+", "+random2+", "+random3+")");
    var random4 = Math.floor(Math.random()*256)
    var random5 = Math.floor(Math.random()*256)
    var random6 = Math.floor(Math.random()*256)
    document.documentElement.style.setProperty("--color2", "rgb("+random4+", "+random5+", "+random6+")");
    var random7 = Math.floor(Math.random()*256)
    var random8 = Math.floor(Math.random()*256)
    var random9 = Math.floor(Math.random()*256)
    document.documentElement.style.setProperty("--color3", "rgb("+random7+", "+random8+", "+random9+")");
}