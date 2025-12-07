package model.dao;
import java.sql.*;
import java.util.*;
import model.*;

public class ProductoDAOImpl implements ProductoDAO {

    @Override
    public void insert(Producto p){
        try(Connection conn=model.DBConnection.getConnection();
            PreparedStatement ps=conn.prepareStatement("INSERT INTO producto(nombre,precio,id_tipo) VALUES(?,?,?)")){
            ps.setString(1,p.getNombre());
            ps.setDouble(2,p.getPrecio());
            ps.setInt(3,p.getIdTipo());
            ps.executeUpdate();
        }catch(Exception e){e.printStackTrace();}
    }

    @Override
    public void update(Producto p){
        try(Connection conn=model.DBConnection.getConnection();
            PreparedStatement ps=conn.prepareStatement("UPDATE producto SET nombre=?,precio=?,id_tipo=? WHERE id=?")){
            ps.setString(1,p.getNombre());
            ps.setDouble(2,p.getPrecio());
            ps.setInt(3,p.getIdTipo());
            ps.setInt(4,p.getId());
            ps.executeUpdate();
        }catch(Exception e){e.printStackTrace();}
    }

    @Override
    public void delete(int id){
        try(Connection conn=model.DBConnection.getConnection();
            PreparedStatement ps=conn.prepareStatement("DELETE FROM producto WHERE id=?")){
            ps.setInt(1,id);
            ps.executeUpdate();
        }catch(Exception e){e.printStackTrace();}
    }

    @Override
    public Producto getById(int id){
        try(Connection conn=model.DBConnection.getConnection();
            PreparedStatement ps=conn.prepareStatement("SELECT * FROM producto WHERE id=?")){
            ps.setInt(1,id);
            ResultSet rs=ps.executeQuery();
            if(rs.next())
                return new Producto(rs.getInt("id"),rs.getString("nombre"),
                                    rs.getDouble("precio"),rs.getInt("id_tipo"));
        }catch(Exception e){e.printStackTrace();}
        return null;
    }

    @Override
    public List<Producto> getAll(){
        List<Producto> lista=new ArrayList<>();
        try(Connection conn=model.DBConnection.getConnection();
            PreparedStatement ps=conn.prepareStatement("SELECT * FROM producto")){
            ResultSet rs=ps.executeQuery();
            while(rs.next())
                lista.add(new Producto(rs.getInt("id"),rs.getString("nombre"),
                                       rs.getDouble("precio"),rs.getInt("id_tipo")));
        }catch(Exception e){e.printStackTrace();}
        return lista;
    }
}
