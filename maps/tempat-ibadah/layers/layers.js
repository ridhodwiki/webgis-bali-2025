var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'OSM DE',
    'type': 'base',
    source: new ol.source.XYZ({
        url: 'https://tile.openstreetmap.de/tiles/osmde/{z}/{x}/{y}.png',
        attributions: [new ol.Attribution({html: '&copy; <a href="http://openstreetmap.org">OpenStreetMap</a> contributors,<a href="http://creativecommons.org/licenses/by-sa/2.0/">CC-BY-SA</a>'})]
    })
})
]
});
var format_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__0 = new ol.format.GeoJSON();
var features_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__0 = format_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__0.readFeatures(json_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__0.addFeatures(features_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__0);var lyr_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__0, 
                style: style_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__0,
    title: '[LapakGIS.com]_BATAS_KABKOTA_AR_EDISI_JULI_2026_<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__0_0.png" /> Sedikit<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__0_1.png" /> Sedang<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__0_2.png" /> Banyak<br />'
        });

lyr_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__0.setVisible(true);
var layersList = [baseLayer,lyr_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__0];
lyr_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__0.set('fieldAliases', {'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'Masjid': 'Masjid', 'Pura': 'Pura', 'Klenteng': 'Klenteng', 'Wihara': 'Wihara', 'Katedral': 'Katedral', 'Gereja': 'Gereja', 'Total': 'Total', });
lyr_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__0.set('fieldImages', {'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'Masjid': 'TextEdit', 'Pura': 'TextEdit', 'Klenteng': 'TextEdit', 'Wihara': 'TextEdit', 'Katedral': 'TextEdit', 'Gereja': 'TextEdit', 'Total': 'TextEdit', });
lyr_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__0.set('fieldLabels', {'WADMKD': 'inline label', 'WADMKK': 'inline label', 'WADMPR': 'inline label', 'Masjid': 'inline label', 'Pura': 'inline label', 'Klenteng': 'inline label', 'Wihara': 'inline label', 'Katedral': 'inline label', 'Gereja': 'inline label', 'Total': 'inline label', });
lyr_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});