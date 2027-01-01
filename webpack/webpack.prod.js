const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { merge } = require('webpack-merge');
const common = require('./webpack.common.js');

module.exports = merge(common, {
  mode: 'production',
  devtool: 'source-map',
  plugins: [
    new HtmlWebpackPlugin({
      template: './webpack/webpack.prod.html',
      filename: 'index.html',
      favicon: path.resolve(__dirname, '../public/image-favicon.png'),
    }),
  ],
});
