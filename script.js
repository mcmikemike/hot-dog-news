body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; margin: 0; background-color: #f9f9f9; color: #333; transition: 0.3s; }

/* Mustard Mode Toggle */
.mustard-theme { background-color: #ffdb58 !important; color: #4b3621 !important; }
.mustard-theme .main-header { background-color: #ffeb99; border-bottom: 5px solid #e1ad01; }
.mustard-theme .card { background: #fff9e6; border-color: #e1ad01; }

/* Top Bar */
.top-bar { background: #222; color: white; font-size: 11px; padding: 10px; text-align: center; text-transform: uppercase; letter-spacing: 1px; }
.mustard-btn { background: #e1ad01; border: none; color: white; padding: 2px 8px; cursor: pointer; border-radius: 3px; margin-left: 10px; font-size: 10px; }

/* Header */
.main-header { background: white; padding: 50px 20px; text-align: center; border-bottom: 5px solid #d32f2f; }
.main-header h1 { font-size: 60px; margin: 0; letter-spacing: -3px; font-weight: 900; }

/* News Ticker */
.ticker-wrap { background: #d32f2f; overflow: hidden; white-space: nowrap; padding: 12px 0; }
.ticker { display: inline-block; animation: marquee 25s linear infinite; color: white; font-weight: bold; font-size: 14px; }
.ticker-item { padding: 0 60px; }
@keyframes marquee { 0% { transform: translateX(100%); } 100% { transform: translateX(-100%); } }

/* Big Feature Square */
#feature-article {
    width: 95%; max-width: 1100px; height: 450px; margin: 20px auto;
    background: linear-gradient(transparent, rgba(0,0,0,0.9)), url('https://images.unsplash.com/photo-1541214113241-21578d2d9b62?q=80&w=2000');
    background-size: cover; background-position: center;
    display: flex; align-items: flex-end; border-radius: 8px; overflow: hidden;
}
.feature-text { padding: 30px; color: white; }
.category-tag { background: #d32f2f; padding: 5px 10px; font-size: 12px; font-weight: bold; border-radius: 3px; }

/* News Grid */
.news-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; padding: 20px; max-width: 1200px; margin: 0 auto; }
.card { background: white; padding: 20px; border-bottom: 4px solid #ddd; border-radius: 4px; box-shadow: 0 2px 5px rgba(0,0,0,0.05); }
.card h3 { margin-top: 0; font-size: 18px; line-height: 1.3; }
.card a { color: #d32f2f; text-decoration: none; font-weight: bold; font-size: 14px; }
footer { text-align: center; padding: 40px; color: #888; font-size: 12px; }