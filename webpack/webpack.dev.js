const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { merge } = require('webpack-merge');
const common = require('./webpack.common.js');

module.exports = merge(common, {
  mode: 'development',
  devtool: 'eval-source-map',
  plugins: [
    new HtmlWebpackPlugin({
      template: './webpack/webpack.dev.html',
      filename: 'index.html',
      favicon: path.resolve(__dirname, '../public/image-favicon.png'),
    }),
  ],
  output: {
    // dev-server 必须用绝对路径，否则 HMR 和资源注入会失败
    publicPath: '/',
  },
  devServer: {
    static: false, // dev 模式不需要额外静态目录，webpack 会从内存提供
    compress: true,
    port: 8080,
    open: true,
    hot: true,
    historyApiFallback: true,
  },
});
