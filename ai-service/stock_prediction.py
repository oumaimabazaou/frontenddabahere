import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, mean_squared_error
import joblib
from datetime import datetime, timedelta
import warnings
warnings.filterwarnings('ignore')

class StockPredictionService:
    def __init__(self):
        self.model = None
        self.scaler = StandardScaler()
        self.feature_columns = [
            'quantite_vendue_7j', 'quantite_vendue_30j', 'quantite_actuelle',
            'jour_semaine', 'mois', 'saison', 'promotion_active',
            'prix_actuel', 'rating_produit', 'nombre_vues_7j'
        ]
    
    def prepare_features(self, data):
        """Prépare les features pour la prédiction"""
        df = data.copy()
        
        # Features temporelles
        df['jour_semaine'] = pd.to_datetime(df['date']).dt.dayofweek
        df['mois'] = pd.to_datetime(df['date']).dt.month
        df['saison'] = df['mois'].apply(self._get_season)
        
        # Features de vente
        df['quantite_vendue_7j'] = df.groupby('produit_id')['quantite_vendue'].rolling(7).sum().reset_index(0, drop=True)
        df['quantite_vendue_30j'] = df.groupby('produit_id')['quantite_vendue'].rolling(30).sum().reset_index(0, drop=True)
        
        # Features de popularité
        df['nombre_vues_7j'] = df.groupby('produit_id')['nombre_vues'].rolling(7).sum().reset_index(0, drop=True)
        
        # Gestion des valeurs manquantes
        df = df.fillna(0)
        
        return df[self.feature_columns]
    
    def _get_season(self, month):
        """Détermine la saison basée sur le mois"""
        if month in [12, 1, 2]:
            return 0  # Hiver
        elif month in [3, 4, 5]:
            return 1  # Printemps
        elif month in [6, 7, 8]:
            return 2  # Été
        else:
            return 3  # Automne
    
    def train_model(self, training_data):
        """Entraîne le modèle de prédiction"""
        X = self.prepare_features(training_data)
        y = training_data['quantite_vendue_future']  # Quantité vendue dans les 7 prochains jours
        
        # Division des données
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
        
        # Normalisation
        X_train_scaled = self.scaler.fit_transform(X_train)
        X_test_scaled = self.scaler.transform(X_test)
        
        # Entraînement du modèle
        self.model = RandomForestRegressor(n_estimators=100, random_state=42)
        self.model.fit(X_train_scaled, y_train)
        
        # Évaluation
        y_pred = self.model.predict(X_test_scaled)
        mae = mean_absolute_error(y_test, y_pred)
        rmse = np.sqrt(mean_squared_error(y_test, y_pred))
        
        print(f"MAE: {mae:.2f}")
        print(f"RMSE: {rmse:.2f}")
        
        return self.model
    
    def predict_stock_depletion(self, produit_data):
        """Prédit quand le stock sera épuisé"""
        if self.model is None:
            raise ValueError("Le modèle n'est pas entraîné")
        
        X = self.prepare_features(produit_data)
        X_scaled = self.scaler.transform(X)
        
        # Prédiction de la demande quotidienne
        demande_prevue = self.model.predict(X_scaled)[0]
        
        # Calcul des jours avant épuisement
        stock_actuel = produit_data['quantite_actuelle'].iloc[0]
        if demande_prevue > 0:
            jours_avant_epuisement = stock_actuel / demande_prevue
            date_epuisement = datetime.now() + timedelta(days=int(jours_avant_epuisement))
        else:
            jours_avant_epuisement = float('inf')
            date_epuisement = None
        
        return {
            'demande_prevue_quotidienne': demande_prevue,
            'jours_avant_epuisement': jours_avant_epuisement,
            'date_epuisement_prevue': date_epuisement,
            'recommandation_restock': self._get_restock_recommendation(jours_avant_epuisement)
        }
    
    def _get_restock_recommendation(self, jours_avant_epuisement):
        """Recommandation de réapprovisionnement"""
        if jours_avant_epuisement <= 3:
            return "URGENT - Réapprovisionner immédiatement"
        elif jours_avant_epuisement <= 7:
            return "ATTENTION - Réapprovisionner dans les 2-3 jours"
        elif jours_avant_epuisement <= 14:
            return "PLANIFIER - Prévoir réapprovisionnement"
        else:
            return "OK - Stock suffisant"
    
    def save_model(self, filepath):
        """Sauvegarde le modèle"""
        joblib.dump({
            'model': self.model,
            'scaler': self.scaler,
            'feature_columns': self.feature_columns
        }, filepath)
    
    def load_model(self, filepath):
        """Charge le modèle"""
        data = joblib.load(filepath)
        self.model = data['model']
        self.scaler = data['scaler']
        self.feature_columns = data['feature_columns']

# Service d'analyse de sentiment pour les avis clients
class SentimentAnalysisService:
    def __init__(self):
        self.model = None
        self.vectorizer = None
    
    def analyze_customer_satisfaction(self, reviews_data):
        """Analyse la satisfaction client basée sur les avis"""
        from textblob import TextBlob
        import re
        
        results = []
        for review in reviews_data:
            # Nettoyage du texte
            clean_text = re.sub(r'[^a-zA-Z\s]', '', review['commentaire'])
            
            # Analyse de sentiment avec TextBlob
            blob = TextBlob(clean_text)
            sentiment_score = blob.sentiment.polarity
            
            # Classification
            if sentiment_score > 0.1:
                sentiment = 'POSITIF'
            elif sentiment_score < -0.1:
                sentiment = 'NEGATIF'
            else:
                sentiment = 'NEUTRE'
            
            results.append({
                'review_id': review['id'],
                'sentiment': sentiment,
                'score': sentiment_score,
                'confidence': abs(sentiment_score)
            })
        
        return results
    
    def get_satisfaction_metrics(self, sentiment_results):
        """Calcule les métriques de satisfaction"""
        total = len(sentiment_results)
        if total == 0:
            return None
        
        positifs = sum(1 for r in sentiment_results if r['sentiment'] == 'POSITIF')
        negatifs = sum(1 for r in sentiment_results if r['sentiment'] == 'NEGATIF')
        neutres = sum(1 for r in sentiment_results if r['sentiment'] == 'NEUTRE')
        
        return {
            'satisfaction_globale': (positifs / total) * 100,
            'pourcentage_positif': (positifs / total) * 100,
            'pourcentage_negatif': (negatifs / total) * 100,
            'pourcentage_neutre': (neutres / total) * 100,
            'score_moyen': np.mean([r['score'] for r in sentiment_results]),
            'recommandation': self._get_satisfaction_recommendation(positifs / total)
        }
    
    def _get_satisfaction_recommendation(self, satisfaction_rate):
        """Recommandation basée sur le taux de satisfaction"""
        if satisfaction_rate >= 0.8:
            return "Excellente satisfaction client - Maintenir la qualité"
        elif satisfaction_rate >= 0.6:
            return "Bonne satisfaction - Quelques améliorations possibles"
        elif satisfaction_rate >= 0.4:
            return "Satisfaction moyenne - Améliorer le service"
        else:
            return "Faible satisfaction - Action corrective urgente"

# Service de prédiction d'affluence
class CustomerFlowPredictionService:
    def __init__(self):
        self.model = None
        self.scaler = StandardScaler()
    
    def prepare_flow_features(self, data):
        """Prépare les features pour la prédiction d'affluence"""
        df = data.copy()
        
        # Features temporelles
        df['heure'] = pd.to_datetime(df['timestamp']).dt.hour
        df['jour_semaine'] = pd.to_datetime(df['timestamp']).dt.dayofweek
        df['mois'] = pd.to_datetime(df['timestamp']).dt.month
        df['est_weekend'] = df['jour_semaine'].isin([5, 6]).astype(int)
        df['est_jour_ferie'] = df['est_jour_ferie'].astype(int)
        
        # Features météo (si disponibles)
        df['temperature'] = df.get('temperature', 20)  # Valeur par défaut
        df['precipitation'] = df.get('precipitation', 0)
        
        # Features promotionnelles
        df['promotions_actives'] = df.get('promotions_actives', 0)
        
        # Features historiques
        df['affluence_meme_heure_semaine_precedente'] = df.groupby(['heure', 'jour_semaine'])['nombre_clients'].shift(7)
        df['affluence_moyenne_7j'] = df['nombre_clients'].rolling(7*24).mean()
        
        return df.fillna(0)
    
    def predict_customer_flow(self, input_data):
        """Prédit l'affluence de clients"""
        if self.model is None:
            raise ValueError("Le modèle n'est pas entraîné")
        
        X = self.prepare_flow_features(input_data)
        feature_cols = ['heure', 'jour_semaine', 'mois', 'est_weekend', 'est_jour_ferie',
                       'temperature', 'precipitation', 'promotions_actives',
                       'affluence_meme_heure_semaine_precedente', 'affluence_moyenne_7j']
        
        X_scaled = self.scaler.transform(X[feature_cols])
        prediction = self.model.predict(X_scaled)
        
        return {
            'affluence_prevue': int(prediction[0]),
            'niveau_affluence': self._get_affluence_level(prediction[0]),
            'recommandations': self._get_staffing_recommendations(prediction[0])
        }
    
    def _get_affluence_level(self, predicted_customers):
        """Détermine le niveau d'affluence"""
        if predicted_customers >= 100:
            return "TRES_FORTE"
        elif predicted_customers >= 50:
            return "FORTE"
        elif predicted_customers >= 20:
            return "MOYENNE"
        else:
            return "FAIBLE"
    
    def _get_staffing_recommendations(self, predicted_customers):
        """Recommandations de personnel"""
        if predicted_customers >= 100:
            return "Prévoir personnel supplémentaire et optimiser les processus"
        elif predicted_customers >= 50:
            return "Personnel standard + 1-2 personnes supplémentaires"
        elif predicted_customers >= 20:
            return "Personnel standard suffisant"
        else:
            return "Personnel réduit possible"
