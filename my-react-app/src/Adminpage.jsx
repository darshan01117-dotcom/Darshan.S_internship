function Adminpage() {
    return (
        <Routes>
            {/* <Route path="/admin" element={<Admin />}> */}
            <Route
                path="login"
                element={<Login />}
            />

            <Route
                path="/admin"
                element={
                    <ProtectedRoute>
                        <Admin />
                    </ProtectedRoute>
                }
            />

            {/* </Route> */}
        </Routes>
    );
}