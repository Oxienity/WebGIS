var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'OSM',
    'type': 'base',
    source: new ol.source.OSM()
})
]
});
var format_DKIJakarta2023_0 = new ol.format.GeoJSON();
var features_DKIJakarta2023_0 = format_DKIJakarta2023_0.readFeatures(json_DKIJakarta2023_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DKIJakarta2023_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_DKIJakarta2023_0.addFeatures(features_DKIJakarta2023_0);var lyr_DKIJakarta2023_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_DKIJakarta2023_0, 
                style: style_DKIJakarta2023_0,
    title: 'DKI  Jakarta 2023<br />\
    <img src="styles/legend/DKIJakarta2023_0_0.png" /> Rendah<br />\
    <img src="styles/legend/DKIJakarta2023_0_1.png" /> Sedang<br />\
    <img src="styles/legend/DKIJakarta2023_0_2.png" /> Tinggi<br />\
    <img src="styles/legend/DKIJakarta2023_0_3.png" /> Sangat Tinggi<br />'
        });

lyr_DKIJakarta2023_0.setVisible(true);
var layersList = [baseLayer,lyr_DKIJakarta2023_0];
lyr_DKIJakarta2023_0.set('fieldAliases', {'WADMKK': 'WADMKK', 'PADI2023': 'PADI2023', 'BERAS2023': 'BERAS2023', });
lyr_DKIJakarta2023_0.set('fieldImages', {'WADMKK': 'TextEdit', 'PADI2023': 'TextEdit', 'BERAS2023': 'TextEdit', });
lyr_DKIJakarta2023_0.set('fieldLabels', {'WADMKK': 'no label', 'PADI2023': 'header label', 'BERAS2023': 'header label', });
lyr_DKIJakarta2023_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});