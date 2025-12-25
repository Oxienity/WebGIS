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
var format_DKIJakarta_2024_0 = new ol.format.GeoJSON();
var features_DKIJakarta_2024_0 = format_DKIJakarta_2024_0.readFeatures(json_DKIJakarta_2024_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DKIJakarta_2024_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_DKIJakarta_2024_0.addFeatures(features_DKIJakarta_2024_0);var lyr_DKIJakarta_2024_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_DKIJakarta_2024_0, 
                style: style_DKIJakarta_2024_0,
    title: 'DKI Jakarta_2024<br />\
    <img src="styles/legend/DKIJakarta_2024_0_0.png" /> Rendah<br />\
    <img src="styles/legend/DKIJakarta_2024_0_1.png" /> Sedang<br />\
    <img src="styles/legend/DKIJakarta_2024_0_2.png" /> Tinggi<br />\
    <img src="styles/legend/DKIJakarta_2024_0_3.png" /> Sangat Tinggi<br />'
        });

lyr_DKIJakarta_2024_0.setVisible(true);
var layersList = [baseLayer,lyr_DKIJakarta_2024_0];
lyr_DKIJakarta_2024_0.set('fieldAliases', {'WADMKK': 'WADMKK', 'PADI2024': 'PADI2024', 'BERAS2024': 'BERAS2024', });
lyr_DKIJakarta_2024_0.set('fieldImages', {'WADMKK': 'TextEdit', 'PADI2024': 'TextEdit', 'BERAS2024': 'TextEdit', });
lyr_DKIJakarta_2024_0.set('fieldLabels', {'WADMKK': 'no label', 'PADI2024': 'header label', 'BERAS2024': 'header label', });
lyr_DKIJakarta_2024_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});