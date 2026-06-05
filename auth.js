// ============================================================
//  KEVAJO – auth.js  |  Authentification & Gestion Utilisateurs
// ============================================================

const AUTH = (() => {

  /* ── Clés localStorage ── */
  const KEYS = {
    users:   'kevajo_users',
    session: 'kevajo_session',
    orders:  'kevajo_orders',
    announcements: 'kevajo_announcements',
    customProducts: 'kevajo_custom_products',
  };

  /* ── Compte admin par défaut ── */
  const DEFAULT_ADMIN = {
    id: 'admin-001',
    firstName: 'Admin',
    lastName:  'Kevajo',
    email:     'admin@kevajo.com',
    password:  btoa('Admin123!'),       // encodé base64 (démo uniquement)
    role:      'admin',
    avatar:    '',
    provider:  'email',
    createdAt: new Date('2024-01-01').toISOString(),
    lastLogin: null,
    ordersCount: 0,
    status:    'active',
  };

  /* ── Initialisation (seed admin si absent) ── */
  function init() {
    const users = getUsers();
    if (!users.find(u => u.email === DEFAULT_ADMIN.email)) {
      users.unshift(DEFAULT_ADMIN);
      saveUsers(users);
    }
    // Seed annonces par défaut
    if (!localStorage.getItem(KEYS.announcements)) {
      saveAnnouncements([
        { id: 'ann-1', title: '🔥 Soldes d\'été – jusqu\'à -30%', body: 'Profitez de nos offres exceptionnelles sur toute la boutique jusqu\'au 30 juin.', type: 'promo', active: true, createdAt: new Date().toISOString() },
        { id: 'ann-2', title: '🚚 Livraison gratuite dès 50 000 CFA', body: 'Commandez pour 50 000 CFA ou plus et bénéficiez de la livraison offerte en Côte d\'Ivoire.', type: 'info', active: true, createdAt: new Date().toISOString() },
      ]);
    }
  }

  /* ── Helpers ── */
  function getUsers()  { return JSON.parse(localStorage.getItem(KEYS.users)  || '[]'); }
  function saveUsers(u){ localStorage.setItem(KEYS.users, JSON.stringify(u)); }
  function getSession(){ return JSON.parse(localStorage.getItem(KEYS.session) || 'null'); }
  function setSession(u){ localStorage.setItem(KEYS.session, JSON.stringify(u)); }
  function clearSession(){ localStorage.removeItem(KEYS.session); }
  function genId(){ return 'usr-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7); }
  function hashPw(pw){ return btoa(unescape(encodeURIComponent(pw))); }

  /* ── Inscription email ── */
  function register({ firstName, lastName, email, password }) {
    const users = getUsers();
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: 'Cet email est déjà utilisé.' };
    }
    const user = {
      id: genId(), firstName, lastName,
      email: email.toLowerCase(),
      password: hashPw(password),
      role: 'customer',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(firstName+'+'+lastName)}&background=f75916&color=fff&size=128`,
      provider: 'email',
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
      ordersCount: 0,
      status: 'active',
    };
    users.push(user);
    saveUsers(users);
    const { password: _, ...safe } = user;
    setSession(safe);
    return { ok: true, user: safe };
  }

  /* ── Connexion email ── */
  function login(email, password) {
    const users = getUsers();
    const user  = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user)                         return { ok: false, error: 'Aucun compte trouvé avec cet email.' };
    if (user.status === 'suspended')   return { ok: false, error: 'Ce compte a été suspendu. Contactez le support.' };
    if (user.password !== hashPw(password) && user.password !== password) {
      // allow pre-hashed (admin seed uses btoa directly)
      if (user.password !== btoa(password)) {
        return { ok: false, error: 'Mot de passe incorrect.' };
      }
    }
    user.lastLogin = new Date().toISOString();
    saveUsers(users);
    const { password: _, ...safe } = user;
    setSession(safe);
    return { ok: true, user: safe };
  }

  /* ── OAuth simulé (Google / Facebook) ── */
  function oauthLogin(provider, mockProfile) {
    const users = getUsers();
    let user = users.find(u => u.email === mockProfile.email);
    if (!user) {
      user = {
        id: genId(),
        firstName: mockProfile.firstName,
        lastName:  mockProfile.lastName,
        email:     mockProfile.email,
        password:  '',
        role:      'customer',
        avatar:    mockProfile.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(mockProfile.firstName+'+'+mockProfile.lastName)}&background=f75916&color=fff&size=128`,
        provider,
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        ordersCount: 0,
        status: 'active',
      };
      users.push(user);
      saveUsers(users);
    } else {
      user.lastLogin = new Date().toISOString();
      user.avatar = user.avatar || mockProfile.avatar;
      saveUsers(users);
    }
    const { password: _, ...safe } = user;
    setSession(safe);
    return { ok: true, user: safe };
  }

  /* ── Déconnexion ── */
  function logout() {
    clearSession();
    window.location.href = 'index.html';
  }

  /* ── Getters ── */
  function currentUser() { return getSession(); }
  function isLoggedIn()  { return !!getSession(); }
  function isAdmin()     { const u = getSession(); return u && u.role === 'admin'; }

  /* ── Commandes ── */
  function getOrders()         { return JSON.parse(localStorage.getItem(KEYS.orders) || '[]'); }
  function saveOrders(orders)  { localStorage.setItem(KEYS.orders, JSON.stringify(orders)); }
  function addOrder(order)     { const o = getOrders(); o.unshift(order); saveOrders(o); }
  function getUserOrders(uid)  { return getOrders().filter(o => o.userId === uid); }
  function updateOrderStatus(id, status) {
    const orders = getOrders();
    const o = orders.find(x => x.id === id);
    if (o) { o.status = status; o.updatedAt = new Date().toISOString(); saveOrders(orders); }
  }

  /* ── Annonces ── */
  function getAnnouncements()       { return JSON.parse(localStorage.getItem(KEYS.announcements) || '[]'); }
  function saveAnnouncements(list)  { localStorage.setItem(KEYS.announcements, JSON.stringify(list)); }
  function addAnnouncement(ann)     { const list = getAnnouncements(); ann.id = 'ann-' + Date.now(); ann.createdAt = new Date().toISOString(); list.unshift(ann); saveAnnouncements(list); return ann; }
  function deleteAnnouncement(id)   { saveAnnouncements(getAnnouncements().filter(a => a.id !== id)); }
  function toggleAnnouncement(id)   { const list = getAnnouncements(); const a = list.find(x => x.id === id); if (a) { a.active = !a.active; saveAnnouncements(list); } }

  /* ── Produits custom ── */
  function getCustomProducts()      { return JSON.parse(localStorage.getItem(KEYS.customProducts) || '[]'); }
  function saveCustomProducts(list) { localStorage.setItem(KEYS.customProducts, JSON.stringify(list)); }
  function addCustomProduct(p)      { const list = getCustomProducts(); p.id = 9000 + Date.now() % 10000; p.createdAt = new Date().toISOString(); list.unshift(p); saveCustomProducts(list); return p; }
  function deleteCustomProduct(id)  { saveCustomProducts(getCustomProducts().filter(p => p.id !== id)); }
  function updateCustomProduct(id, data) {
    const list = getCustomProducts();
    const idx = list.findIndex(p => p.id === id);
    if (idx > -1) { list[idx] = { ...list[idx], ...data }; saveCustomProducts(list); }
  }

  /* ── Admin: gestion users ── */
  function suspendUser(id)  { const u = getUsers(); const x = u.find(y => y.id === id); if (x) { x.status = x.status === 'suspended' ? 'active' : 'suspended'; saveUsers(u); } }
  function deleteUser(id)   { saveUsers(getUsers().filter(u => u.id !== id)); }
  function promoteUser(id)  { const u = getUsers(); const x = u.find(y => y.id === id); if (x) { x.role = x.role === 'admin' ? 'customer' : 'admin'; saveUsers(u); } }

  /* ── Guard de page ── */
  function requireLogin(redirectTo = 'login.html') {
    if (!isLoggedIn()) { window.location.href = redirectTo + '?redirect=' + encodeURIComponent(window.location.pathname); return false; }
    return true;
  }
  function requireAdmin(redirectTo = 'index.html') {
    if (!isAdmin()) { alert('Accès refusé. Zone administrateur.'); window.location.href = redirectTo; return false; }
    return true;
  }

  /* ── Statistiques admin ── */
  function getStats() {
    const users  = getUsers();
    const orders = getOrders();
    const total  = orders.reduce((s, o) => s + (o.total || 0), 0);
    return {
      totalUsers:    users.filter(u => u.role !== 'admin').length,
      totalOrders:   orders.length,
      totalRevenue:  total,
      pendingOrders: orders.filter(o => o.status === 'pending').length,
      newUsersToday: users.filter(u => u.createdAt && u.createdAt.startsWith(new Date().toISOString().slice(0, 10))).length,
    };
  }

  /* ── Init ── */
  init();

  return {
    register, login, oauthLogin, logout,
    currentUser, isLoggedIn, isAdmin,
    requireLogin, requireAdmin,
    getUsers, suspendUser, deleteUser, promoteUser,
    getOrders, addOrder, getUserOrders, updateOrderStatus,
    getAnnouncements, addAnnouncement, deleteAnnouncement, toggleAnnouncement,
    getCustomProducts, addCustomProduct, deleteCustomProduct, updateCustomProduct,
    getStats,
  };
})();
