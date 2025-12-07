package model.dao;
import java.sql.*;
import java.util.*;
import model.*;

public class TipoProductoDAOImpl implements TipoProductoDAO {

    @Override
    public void insert(TipoProducto t){
        try(Connection conn=model.DBConnection.getConnection();
            PreparedStatement ps=conn.prepareStatement("INSERT INTO tipo_producto(nombre) VALUES(?)")){
            ps.setString(1,t.getNombre());
            ps.executeUpdate();
        }catch(Exception e){e.printStackTrace();}
    }

    @Override
    public void update(TipoProducto t){
        try(Connection conn=model.DBConnection.getConnection();
            PreparedStatement ps=conn.prepareStatement("UPDATE tipo_producto SET nombre=? WHERE id=?")){
            ps.setString(1,t.getNombre());
            ps.setInt(2,t.getId());
            ps.executeUpdate();
        }catch(Exception e){e.printStackTrace();}
    }

    @Override
    public void delete(int id){
        try(Connection conn=model.DBConnection.getConnection();
            PreparedStatement ps=conn.prepareStatement("DELETE FROM tipo_producto WHERE id=?")){
            ps.setInt(1,id);
            ps.executeUpdate();
        }catch(Exception e){e.printStackTrace();}
    }

    @Override
    public TipoProducto getById(int id){
        try(Connection conn=model.DBConnection.getConnection();
            PreparedStatement ps=conn.prepareStatement("SELECT * FROM tipo_producto WHERE id=?")){
            ps.setInt(1,id);
            ResultSet rs=ps.executeQuery();
            if(rs.next())
                return new TipoProducto(rs.getInt("id"),rs.getString("nombre"));
        }catch(Exception e){e.printStackTrace();}
        return null;
    }

    @Override
    public List<TipoProducto> getAll(){
        List<TipoProducto> lista=new ArrayList<>();
        try(Connection conn=model.DBConnection.getConnection();
            PreparedStatement ps=conn.prepareStatement("SELECT * FROM tipo_producto")){
            ResultSet rs=ps.executeQuery();
            while(rs.next())
                lista.add(new TipoProducto(rs.getInt("id"),rs.getString("nombre")));
        }catch(Exception e){e.printStackTrace();}
        return lista;
    }
}
