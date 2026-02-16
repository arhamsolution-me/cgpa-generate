from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/calculate', methods=['POST'])
def calculate():
    try:
        data = request.json
        courses = data.get('courses', [])
        
        if not courses:
            return jsonify({'error': 'No courses provided'}), 400
            
        total_credit_hours = 0
        total_weighted_points = 0
        
        for course in courses:
            gp = float(course.get('gp', 0))
            credits = float(course.get('credits', 0))
            
            total_weighted_points += gp * credits
            total_credit_hours += credits
            
        if total_credit_hours == 0:
            cgpa = 0
        else:
            cgpa = round(total_weighted_points / total_credit_hours, 2)
            
        return jsonify({
            'cgpa': cgpa,
            'total_credits': total_credit_hours,
            'total_points': round(total_weighted_points, 2)
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
